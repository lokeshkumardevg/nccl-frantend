import React from 'react';
import { StyleSheet } from 'react-native';
import { List } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const BellIcon = (props: any) => <List.Icon {...props} icon="bell" />;
const ThemeIcon = (props: any) => <List.Icon {...props} icon="theme-light-dark" />;
const InfoIcon = (props: any) => <List.Icon {...props} icon="information" />;

export default function MoreScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <List.Section>
                <List.Subheader>Settings</List.Subheader>
                <List.Item title="Notifications" left={BellIcon} />
                <List.Item title="Theme" left={ThemeIcon} />
                <List.Item title="About" left={InfoIcon} />
            </List.Section>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
});
