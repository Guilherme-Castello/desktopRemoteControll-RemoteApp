import { Button, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { websocketService } from '@/services/websocket/websocket';
import { useState } from 'react';

export default function HomeScreen() {

  const [userId, setUserId] = useState<string>("")
  const [defineVolumeTo, setDefineVolumeTo] = useState<string>("")

  function wsReconnect() {
    console.log(userId)
    websocketService.connect(userId)
  }

  function wsPlayPause() {
    websocketService.sendToApi({
      messageType: 'mediaPlayPause',
      payload: {
        message: "",
      }
    })
  }

  function wsVolumeUp() {
    websocketService.sendToApi({
      messageType: 'volumeUp',
      payload: {
        message: "",
      }
    })
  }

  function wsVolumeDown() {
    websocketService.sendToApi({
      messageType: 'volumeDown',
      payload: {
        message: "",
      }
    })
  }

  function wsVolumeDefine() {
    websocketService.sendToApi({
      messageType: 'volumeDefine',
      payload: {
        message: defineVolumeTo,
      }
    })
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <Button title='Pause / Play' onPress={() => wsPlayPause()}/>
          <ThemedView style={{flexDirection: 'row', gap: "3"}}>
            <Button title='Volume Up' onPress={() => wsVolumeUp()}/>
            <Button title='Volume Down' onPress={() => wsVolumeDown()}/>
          </ThemedView>
          <ThemedView style={{flexDirection: 'row', gap: "3"}}>
            <TextInput
              style={{borderColor: "black", borderWidth: 0.5, width: 70}}
              value={defineVolumeTo}
              onChangeText={setDefineVolumeTo}
              placeholder='00%'
            />
            <Button title='Volume Down' onPress={() => wsVolumeDefine()}/>
          </ThemedView>
          <ThemedView style={{flexDirection: "row", gap: 10}}>
            <TextInput
              style={{borderColor: "black", borderWidth: 0.5, width: 70}}
              value={userId}
              onChangeText={setUserId}
              placeholder='00000'
            />
            <Button title='Connect' onPress={() => wsReconnect()}/>
          </ThemedView>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
