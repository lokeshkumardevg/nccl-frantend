import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Appbar, Avatar } from 'react-native-paper';
import { useNavigation, DrawerActions } from '@react-navigation/native';

const CustomAppBar = ({ navigation, back, options, route }: any) => {
    const title = options?.title || route?.name || 'NCCL';

    return (
        <Appbar.Header style={styles.header}>
            {back ? (
                <Appbar.BackAction onPress={navigation.goBack} color="white" />
            ) : (
                <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
                    <Avatar.Icon size={40} icon="menu" style={{ backgroundColor: 'transparent' }} color="white" />
                </TouchableOpacity>
            )}
            <Appbar.Content title={title} titleStyle={styles.title} />
            {options?.headerRight ? (
                options.headerRight()
            ) : (
                <Appbar.Action icon="magnify" onPress={() => { }} color="white" />
            )}
        </Appbar.Header>
    );
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'rgb(212, 175, 55)', // NCCL Gold
        elevation: 4,
        borderBottomWidth: 1.5,
        borderBottomColor: 'rgb(192, 192, 192)', // Sterling Silver accent
    },
    title: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default CustomAppBar;
