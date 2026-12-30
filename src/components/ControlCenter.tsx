import React from 'react';
import { Pressable, View } from 'react-native';
import TrackPlayer, { State, usePlaybackState } from 'react-native-track-player';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ControlCenter = () => {
  const playBackState = usePlaybackState();

  const skipToNext = async () => {
    await TrackPlayer.skipToNext();
  };

  const skipToPrevious = async () => {
    await TrackPlayer.skipToPrevious();
  };

  const togglePlayPause = async (playback: State) => {
    const currentTrack = await TrackPlayer.getActiveTrackIndex();
    if (currentTrack !== null) {
      if (playback === State.Paused || playback === State.Ready) {
        await TrackPlayer.play();
      } else {
        await TrackPlayer.pause();
      }
    }
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 24 }}>
      <Pressable onPress={skipToPrevious}>
        <Icon name="skip-previous" size={40} color="#000000" />
      </Pressable>
      <Pressable
        onPress={() =>
          playBackState.state && togglePlayPause(playBackState.state)
        }>
        <Icon
          name={playBackState.state === State.Playing ? 'pause' : 'play'}
          size={45}
          color="#4b60e3ff"
        />
      </Pressable>
      <Pressable onPress={skipToNext}>
        <Icon name="skip-next" size={40} color="#000000" />
      </Pressable>
    </View>
  );
};

export default ControlCenter;