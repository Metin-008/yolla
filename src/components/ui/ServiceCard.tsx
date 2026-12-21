import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, px } from '../../theme';

type Props = {
  title: string;
  sub: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  color: string;
  badge?: boolean;
  onPress?: () => void;
};

export function ServiceCard({ title, sub, icon, tint, color, badge, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}>
      <View style={[styles.art, { backgroundColor: tint }]}>
        <Ionicons name={icon} size={px(50)} color={color} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{sub}</Text>
      {badge && (
        <View style={styles.badge}>
          <Ionicons name="pricetag" size={px(20)} color="#fff" />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: px(185),
    backgroundColor: colors.tile,
    borderRadius: px(18),
    alignItems: 'center',
    paddingTop: px(14),
  },
  art: { width: px(120), height: px(78), borderRadius: px(18), alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: px(24), color: colors.ink, marginTop: px(8) },
  sub: { fontSize: px(19), color: colors.muted, marginTop: px(3) },
  badge: {
    position: 'absolute',
    top: -px(7),
    left: -px(7),
    width: px(34),
    height: px(34),
    borderRadius: px(8),
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
