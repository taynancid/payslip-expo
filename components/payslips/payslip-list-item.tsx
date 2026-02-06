import { Payslip } from '@/store/payslipsSlice';
import { styles } from '@/ui/payslips.styles';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { DateTime } from 'luxon';
import { Pressable, View } from 'react-native';
import { ThemedText } from '../themed-text';

const PayslipListItem = ({ item }: { item: Payslip }) => {
  const fromDate = DateTime.fromISO(item.fromDate).toFormat('MM/dd/yyyy');
  const toDate = DateTime.fromISO(item.toDate).toFormat('MM/dd/yyyy');

  return (
    <Pressable
      style={styles.payslipItem}
      onPress={() => router.push(`/payslips/${item.id}`)}
    >
      <View style={styles.payslipInfo}>
        <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
        <ThemedText style={styles.dateRange}>
          {fromDate} - {toDate}
        </ThemedText>
      </View>
      <View style={styles.arrowContainer}>
        <Ionicons name="chevron-forward" size={24} color="#ccc" />
      </View>
    </Pressable>
  );
};

export default PayslipListItem;
