import TrackPlayer, { Event, RepeatMode } from 'react-native-track-player';
import { playListData } from './constants';

export async function setupPlayer() {
  let isSetup = false;
  try {
    await TrackPlayer.getActiveTrackIndex();
    isSetup = true;
  } catch (e) {
    await TrackPlayer.setupPlayer();
    isSetup = true;
  } finally {
    return isSetup;
  }
}

export async function addTrack() {
  const validTracks = playListData.filter(track => Boolean(track.url));
  if (validTracks.length > 0) {
    await TrackPlayer.add(validTracks);
    await TrackPlayer.setRepeatMode(RepeatMode.Queue);
  }
}

export async function playbackService() {
  TrackPlayer.addEventListener(Event.RemotePause, () => {
    TrackPlayer.pause();
  });

  TrackPlayer.addEventListener(Event.RemotePlay, () => {
    TrackPlayer.play();
  });
}
