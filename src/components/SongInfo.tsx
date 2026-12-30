import React, { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Track } from 'react-native-track-player';

type SongInfoProps = PropsWithChildren<{
  track: Track | null | undefined;
}>;

const SongInfo = ({ track }: SongInfoProps) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.name}>{track?.title}</Text>
        <Text style={styles.artist}>
          {track?.artist} {track?.album ? `• ${track?.album}` : ''}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  name: {
    marginBottom: 8,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  artist: {
    color: '#A0A8C8',
    textAlign: 'center',
    fontSize: 14,
  },
});

export default SongInfo;