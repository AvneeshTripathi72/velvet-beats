import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import TrackPlayer, { useProgress } from 'react-native-track-player';

const SongSlider = () => {
  const { position, duration } = useProgress();

  return (
    <View>
      <Slider
        value={position}
        minimumValue={0}
        maximumValue={duration || 1}
        thumbTintColor="#4b60e3"
        maximumTrackTintColor="#CCCCCC"
        minimumTrackTintColor="#4b60e3"
        onSlidingComplete={async value => {
          await TrackPlayer.seekTo(value);
        }}
        style={styles.sliderContainer}
      />
      <View style={styles.timeContainer}>
        <Text style={styles.time}>
          {new Date(position * 1000).toISOString().substring(15, 19)}
        </Text>
        <Text style={styles.time}>
          {new Date(Math.max(0, (duration - position) * 1000))
            .toISOString()
            .substring(15, 19)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sliderContainer: {
    width: 350,
    height: 40,
    marginTop: 25,
    flexDirection: 'row',
  },
  timeContainer: {
    width: 340,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  time: {
    color: '#000000',
  },
});

export default SongSlider;