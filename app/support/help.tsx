import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { INK } from '../../src/components/ui/ui';
import { ListRow, SupportHeader } from '../../src/components/ui/SupportUI';
import { px } from '../../src/theme';

export default function Help() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <SupportHeader exit />
      <View style={{ paddingHorizontal: px(40) }}>
        <Text style={styles.h}>Necə kömək edə bilərik?</Text>
        <ListRow icon="car-outline" label="Bir səyahətlə bağlı köməyə ehtiyacım var" onPress={() => router.push('/support/trips')} />
        <ListRow icon="chatbubble-ellipses-outline" label="Başqa bir şey" last onPress={() => router.push('/support/other')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  h: { fontSize: px(35), lineHeight: px(45), fontWeight: '600', color: INK, marginTop: px(40), marginBottom: px(22), marginLeft: px(1) },
});
