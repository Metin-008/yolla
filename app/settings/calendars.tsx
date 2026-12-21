import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { FormScreen, INK, PrimaryButton } from '../../src/components/ui/ui';
import { Traveler } from '../../src/components/ui/Illustrations';
import { useProfile } from '../../src/store';
import { px } from '../../src/theme';

export default function Calendars() {
  const router = useRouter();
  const { profile } = useProfile();
  return (
    <FormScreen title="Təqvimlər" titleSize={40} footer={<PrimaryButton label={profile.calendarAccess ? 'Təqvim parametrləri' : 'Təqvimə qoşul'} onPress={() => router.push('/settings/calendar-sync')} />}>
      <Animated.View entering={FadeInDown.duration(320)} style={styles.center}>
        <Traveler />
        <Text style={styles.t}>{profile.calendarAccess ? 'Təqvim qoşulub' : 'Qoşulmuş təqvim yoxdur'}</Text>
      </Animated.View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: px(120) },
  t: { fontSize: px(40), lineHeight: px(52), fontWeight: '600', color: INK, marginTop: px(40) },
});
