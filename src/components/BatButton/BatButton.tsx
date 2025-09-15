import React, { useState } from 'react';
import { Text, Pressable } from 'react-native';

import { styles } from './BatButtonStyles';
import generatePass from '../../services/passService';
import { BatTextInput } from '../BatTextInput/BatTextInput';

import * as Clipboard from 'expo-clipboard';


export function BatButton() {
    const [pass, setPass] = React.useState('');

    function handleGenerateButton() {
        let generateToken = generatePass()
        setPass(generateToken);
    }

    function handleCopyButton() {
        Clipboard.setStringAsync(pass);
    }

    return (
        <>
            <BatTextInput pass={pass} />
            <Pressable onPress={handleGenerateButton}
                style={styles.button}>
                <Text style={styles.text}>Generate Password</Text>
            </Pressable>

            <Pressable onPress={handleCopyButton}
                style={styles.button}>
                <Text style={styles.text}>🦇   Copiar   🦇</Text>
            </Pressable>

        </>
    );
}