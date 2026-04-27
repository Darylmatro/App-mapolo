import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert,
} from 'react-native';
import { useTheme } from '@/shared/theme/ThemeContext';
import { ThemeName, RADIUS, SHADOW } from '@/shared/theme/tokens';
import { useFleetStore } from '@/stores/fleet.store';
import { useAlertsStore } from '@/stores/alerts.store';
import { logOut } from '@/features/auth/services/auth.service';
import { useAuthStore } from '@/features/auth/store/auth.store';
import Svg, { Defs, LinearGradient, Stop, Rect, Text as SvgText } from 'react-native-svg';

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <Svg width={72} height={72}>
      <Defs>
        <LinearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#D97757" />
          <Stop offset="1" stopColor="#C15F42" />
        </LinearGradient>
      </Defs>
      <Rect width={72} height={72} rx={22} fill="url(#g)" />
      <SvgText
        x={36} y={46} textAnchor="middle"
        fontSize={26} fontWeight="700" fill="#fff"
      >
        {initials}
      </SvgText>
    </Svg>
  );
}

function RowItem({
  label, hint, onPress, right,
}: { label: string; hint?: string; onPress?: () => void; right?: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      style={[styles.row, { borderBottomColor: theme.border }]}
      onPress={onPress}
      disabled={!onPress && !right}
      accessibilityLabel={label}
    >
      <View style={styles.rowLeft}>
        <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
        {hint && <Text style={[styles.rowHint, { color: theme.textSec }]}>{hint}</Text>}
      </View>
      {right ?? <Text style={[styles.chevron, { color: theme.textTer }]}>›</Text>}
    </TouchableOpacity>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: theme.textSec }]}>{title.toUpperCase()}</Text>
      <View style={[styles.sectionCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        {children}
      </View>
    </View>
  );
}

const THEMES: Array<{ key: ThemeName; label: string }> = [
  { key: 'warm', label: '☀️ Warm' },
  { key: 'dark', label: '🌙 Dark' },
  { key: 'mono', label: '⬜ Mono' },
];

export function ProfileScreen() {
  const { theme, themeName, setTheme } = useTheme();
  const { user, userProfile } = useAuthStore();
  const vehicles = useFleetStore((s) => s.vehicles);
  const alerts = useAlertsStore((s) => s.alerts);
  const [notifEnabled, setNotifEnabled] = React.useState(true);

  const displayName = userProfile?.displayName ?? user?.email?.split('@')[0] ?? 'Utilisateur';
  const email = user?.email ?? '';
  const activeCount = vehicles.filter((v) => v.status !== 'stopped').length;
  const driversCount = new Set(vehicles.map((v) => v.driver)).size;
  const unreadAlerts = alerts.filter((a) => a.unread).length;

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Confirmer la déconnexion ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', style: 'destructive', onPress: logOut },
    ]);
  };

  return (
    <ScrollView style={[styles.root, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
      {/* User card */}
      <View style={[styles.userCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Avatar name={displayName} />
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: theme.text }]}>{displayName}</Text>
          <Text style={[styles.userEmail, { color: theme.textSec }]}>{email}</Text>
          <View style={[styles.roleBadge, { backgroundColor: theme.accent + '22', borderColor: theme.accent + '55' }]}>
            <Text style={[styles.roleText, { color: theme.accent }]}>Gestionnaire de flotte</Text>
          </View>
        </View>
      </View>

      {/* KPIs */}
      <View style={styles.kpiRow}>
        <View style={[styles.kpi, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.kpiValue, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
            {activeCount}/{vehicles.length}
          </Text>
          <Text style={[styles.kpiLabel, { color: theme.textSec }]}>Véhicules actifs</Text>
        </View>
        <View style={[styles.kpi, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.kpiValue, { color: theme.text, fontVariant: ['tabular-nums'] }]}>
            {driversCount}
          </Text>
          <Text style={[styles.kpiLabel, { color: theme.textSec }]}>Chauffeurs</Text>
        </View>
        <View style={[styles.kpi, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={[styles.kpiValue, { color: theme.danger, fontVariant: ['tabular-nums'] }]}>
            {unreadAlerts}
          </Text>
          <Text style={[styles.kpiLabel, { color: theme.textSec }]}>Alertes non lues</Text>
        </View>
      </View>

      {/* Account */}
      <SectionCard title="Compte">
        <RowItem label="Modifier le profil" hint="Nom, photo, mot de passe" onPress={() => {}} />
        <RowItem label="Organisation" hint="Mapolo Fleet" />
      </SectionCard>

      {/* Preferences */}
      <SectionCard title="Préférences">
        <RowItem
          label="Thème"
          hint={THEMES.find((t) => t.key === themeName)?.label}
          right={
            <View style={styles.themeRow}>
              {THEMES.map(({ key, label }) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.themeBtn,
                    {
                      backgroundColor: themeName === key ? theme.accent : theme.surface2,
                      borderColor: themeName === key ? theme.accent : theme.border,
                    },
                  ]}
                  onPress={() => setTheme(key)}
                  accessibilityLabel={`Thème ${label}`}
                >
                  <Text style={{ fontSize: 12, color: themeName === key ? '#fff' : theme.textSec }}>
                    {label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          }
        />
        <RowItem
          label="Notifications push"
          hint="Alertes critiques et avertissements"
          right={
            <Switch
              value={notifEnabled}
              onValueChange={setNotifEnabled}
              trackColor={{ true: theme.accent }}
              accessibilityLabel="Activer les notifications"
            />
          }
        />
        <RowItem label="Langue" hint="Français" onPress={() => {}} />
      </SectionCard>

      {/* Support */}
      <SectionCard title="Support">
        <RowItem label="Centre d'aide" onPress={() => {}} />
        <RowItem label="Contacter le support" onPress={() => {}} />
        <RowItem label="Version" hint="1.0.0 (build 1)" />
      </SectionCard>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.logoutBtn, { borderColor: theme.danger + '55' }]}
        onPress={handleLogout}
        accessibilityLabel="Se déconnecter"
      >
        <Text style={[styles.logoutText, { color: theme.danger }]}>Se déconnecter</Text>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 16, gap: 16 },
  userCard: {
    borderRadius: RADIUS.card, borderWidth: 1, padding: 20,
    flexDirection: 'row', alignItems: 'center', gap: 16,
    ...SHADOW.card,
  },
  userInfo: { flex: 1 },
  userName: { fontSize: 18, fontWeight: '700' },
  userEmail: { fontSize: 13, marginTop: 2 },
  roleBadge: {
    alignSelf: 'flex-start', marginTop: 6,
    borderRadius: RADIUS.pill, borderWidth: 1,
    paddingHorizontal: 10, paddingVertical: 3,
  },
  roleText: { fontSize: 12, fontWeight: '600' },
  kpiRow: { flexDirection: 'row', gap: 8 },
  kpi: {
    flex: 1, borderRadius: RADIUS.md, borderWidth: 1, padding: 12,
    alignItems: 'center', ...SHADOW.card,
  },
  kpiValue: { fontSize: 20, fontWeight: '800' },
  kpiLabel: { fontSize: 11, marginTop: 3, textAlign: 'center' },
  section: { gap: 6 },
  sectionTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, paddingHorizontal: 4 },
  sectionCard: {
    borderRadius: RADIUS.card, borderWidth: 1, overflow: 'hidden', ...SHADOW.card,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1,
  },
  rowLeft: { flex: 1 },
  rowLabel: { fontSize: 15 },
  rowHint: { fontSize: 12, marginTop: 1 },
  chevron: { fontSize: 20, fontWeight: '300' },
  themeRow: { flexDirection: 'row', gap: 4 },
  themeBtn: {
    borderRadius: RADIUS.pill, borderWidth: 1,
    paddingHorizontal: 8, paddingVertical: 4,
  },
  logoutBtn: {
    borderRadius: RADIUS.card, borderWidth: 1.5,
    padding: 14, alignItems: 'center',
  },
  logoutText: { fontSize: 15, fontWeight: '700' },
});
