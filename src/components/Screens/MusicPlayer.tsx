import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import TrackPlayer, {
  Event,
  Track,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { playListData } from '../../constants';
import SongInfo from '../SongInfo';
import SongSlider from '../SongSlider';
import ControlCenter from '../ControlCenter';

const MusicPlayer = () => {
  const [track, setTrack] = useState<Track | null | undefined>(playListData[0]);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (showPlayer) {
          setShowPlayer(false);
          return true;
        }
        return false;
      },
    );
    return () => subscription.remove();
  }, [showPlayer]);

  useTrackPlayerEvents([Event.PlaybackActiveTrackChanged], async event => {
    switch (event.type) {
      case Event.PlaybackActiveTrackChanged: {
        const activeTrack = await TrackPlayer.getActiveTrack();
        setTrack(activeTrack);
        break;
      }
    }
  });

  const handleSelectTrack = async (index: number) => {
    setTrack(playListData[index]);
    setShowPlayer(true);
    await TrackPlayer.skip(index);
    await TrackPlayer.play();
  };

  const activeArtwork =
    typeof track?.artwork === 'string'
      ? { uri: track.artwork }
      : track?.artwork;

  const renderSongItem = ({ item, index }: { item: Track; index: number }) => {
    const artworkSource =
      typeof item.artwork === 'string' ? { uri: item.artwork } : item.artwork;
    const isActive = track?.id === item.id;

    return (
      <Pressable
        style={[styles.songRow, isActive && styles.activeSongRow]}
        onPress={() => handleSelectTrack(index)}>
        {artworkSource && (
          <Image style={styles.rowArtwork} source={artworkSource} />
        )}
        <View style={styles.rowText}>
          <Text style={[styles.rowTitle, isActive && styles.activeRowTitle]}>
            {item.title}
          </Text>
          <Text style={styles.rowArtist}>
            {item.artist} {item.album ? `• ${item.album}` : ''}
          </Text>
        </View>
        <Icon
          name={isActive ? 'equalizer' : 'play-circle-outline'}
          size={28}
          color={isActive ? '#8B5CF6' : '#A0A8C8'}
        />
      </Pressable>
    );
  };

  if (showPlayer) {
    return (
      <View style={styles.playerContainer}>
        <Pressable
          style={styles.backButton}
          hitSlop={12}
          onPress={() => setShowPlayer(false)}>
          <Icon name="arrow-left" size={26} color="#FFFFFF" />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <View style={styles.playerContent}>
          {activeArtwork && (
            <Image style={styles.largeArtwork} source={activeArtwork} />
          )}

          <SongInfo track={track} />
          <SongSlider />
          <ControlCenter />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Songs</Text>
      <FlatList
        data={playListData}
        renderItem={renderSongItem}
        keyExtractor={song => String(song.id)}
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0B0E1A',
    paddingTop: 48,
  },
  header: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  list: {
    width: '100%',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 10,
  },
  songRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#151A2E',
    gap: 12,
  },
  activeSongRow: {
    backgroundColor: '#22294D',
    borderWidth: 1,
    borderColor: '#7C3AED',
  },
  rowArtwork: {
    width: 52,
    height: 52,
    borderRadius: 8,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  activeRowTitle: {
    color: '#C4B5FD',
  },
  rowArtist: {
    fontSize: 12,
    color: '#A0A8C8',
    marginTop: 2,
  },
  playerContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#0B0E1A',
    paddingTop: 48,
    paddingHorizontal: 16,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 8,
    zIndex: 10,
  },
  playerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  largeArtwork: {
    width: 260,
    height: 260,
    borderRadius: 16,
    marginBottom: 8,
  },
});

export default MusicPlayer;