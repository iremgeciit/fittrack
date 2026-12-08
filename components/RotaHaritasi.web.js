import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polyline, Circle } from 'react-native-svg';

export default function RotaHaritasi({ route = [] }) {
  const points = route.filter(
    p => Number.isFinite(p.latitude) &&
         Number.isFinite(p.longitude)
  );

  const lats = points.map(p => p.latitude);
  const lngs = points.map(p => p.longitude);

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const coords = points.map(p => ({
    x: 20 + ((p.longitude - minLng) /
      (maxLng - minLng || 1)) * 280,
    y: 200 - ((p.latitude - minLat) /
      (maxLat - minLat || 1)) * 180
  }));

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Aktivite Rotası</Text>

      {coords.length === 0 ? (
        <Text style={styles.info}>
          Henüz konum verisi bulunmuyor.
        </Text>
      ) : (
        <Svg width="100%" height={220} viewBox="0 0 320 220">
          <Polyline
            points={coords.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#505C83"
            strokeWidth={4}
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <Circle
            cx={coords[0].x}
            cy={coords[0].y}
            r={6}
            fill="#28674D"
          />

          <Circle
            cx={coords[coords.length - 1].x}
            cy={coords[coords.length - 1].y}
            r={6}
            fill="#A84D69"
          />
        </Svg>
      )}

      <Text style={styles.info}>
        Web rota görünümü • {points.length} konum noktası
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#EBEDF5',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#505C83',
  },
  info: {
    color: '#565D70',
    textAlign: 'center',
    padding: 10,
  },
});