import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, px } from '../../src/theme';

const items: Record<string, { label: string; icon: keyof typeof Ionicons.glyphMap; active: keyof typeof Ionicons.glyphMap }> = {
  index: { label: 'Ana səhifə', icon: 'home-outline', active: 'home' },
  activity: { label: 'Fəaliyyət', icon: 'receipt-outline', active: 'receipt' },
  account: { label: 'Hesab', icon: 'person-circle-outline', active: 'person-circle' },
};

function FloatingTabBar({ state }: any) {
  const router = useRouter();
  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <View style={styles.bar}>
        {state.routes.map((route: { key: string; name: string }, i: number) => {
          const cfg = items[route.name];
          if (!cfg) return null;
          const focused = state.index === i;
          return (
            <Pressable
              key={route.key}
              onPress={() => router.navigate((route.name === 'index' ? '/' : `/${route.name}`) as any)}
              style={[styles.item, focused && styles.itemActive]}
            >
              <Ionicons name={focused ? cfg.active : cfg.icon} size={px(40)} color={colors.ink} />
              <Text style={[styles.label, focused && { fontWeight: '500' }]}>{cfg.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p: any) => <FloatingTabBar {...p} />} screenOptions={{ headerShown: false, animation: 'fade' } as any}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: px(35), alignItems: 'center' },
  bar: {
    flexDirection: 'row',
    height: px(102),
    width: px(456),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: px(6),
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: px(51),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  item: { width: px(144), height: px(88), borderRadius: px(44), alignItems: 'center', justifyContent: 'center', gap: px(4) },
  itemActive: { backgroundColor: '#E9EAEA' },
  label: { fontSize: px(17), color: colors.ink },
});
