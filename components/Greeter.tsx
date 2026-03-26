import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '@rneui/themed';

interface GreeterProps {
  greeting: string;
  buttonTitle: string;
}

interface GreeterState {
  name: string;
  greeting: string;
}

const Greeter: React.FC<GreeterProps> = ({ greeting, buttonTitle }) => {
  const [state, setState] = useState<GreeterState>({ name: '', greeting });

  const updateStateObject = (vals: Partial<GreeterState>) => {
    setState((prev) => ({ ...prev, ...vals }));
  };

  return (
    <View style={styles.container}>
      <Text>{state.greeting}</Text>
      <TextInput
        placeholder="Enter your name"
        onChangeText={(val) => updateStateObject({ name: val })}
        value={state.name}
      />
      <Button
        title={buttonTitle}
        onPress={() => {
          updateStateObject({ greeting: `${greeting} to you ${state.name}` });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 20,
  },
});

export default Greeter;
