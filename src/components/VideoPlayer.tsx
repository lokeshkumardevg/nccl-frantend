import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Video from 'react-native-video';
import { ActivityIndicator } from 'react-native-paper';

interface VideoPlayerProps {
    uri: string;
    poster?: string;
}

const VideoPlayer = ({ uri, poster }: VideoPlayerProps) => {
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(false);

    return (
        <View style={styles.container}>
            <Video
                source={{ uri }}
                style={styles.video}
                controls={true}
                poster={poster}
                resizeMode="contain"
                onLoadStart={() => setLoading(true)}
                onLoad={() => setLoading(false)}
                onError={() => {
                    setLoading(false);
                    setError(true);
                }}
            />
            {loading && (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" color="rgb(212, 175, 55)" />
                </View>
            )}
            {error && (
                <View style={styles.errorContainer}>
                    <Text style={{ color: 'white' }}>Failed to load stream</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 220,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    video: {
        width: '100%',
        height: '100%',
    },
    loader: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    errorContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'black',
    },
});

export default VideoPlayer;
