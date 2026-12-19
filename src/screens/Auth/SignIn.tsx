import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, } from 'react-native';
import { StackActions } from '@react-navigation/native';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { CustomButton, CustomInput } from '../../components';
import { setUser } from '../../redux/userSlice';

type SignInForm = {
  email: string;
  password: string;
};

type SignInErrors = {
  email?: string;
  password?: string;
};

const validateSignIn = (form: SignInForm): SignInErrors => {
  const errors: SignInErrors = {};

  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }

  if (!form.password) {
    errors.password = 'Password is required';
  }
  return errors;
};

const SignIn = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const registeredUser = useAppSelector(state => state.user.registeredUser,);

  const [form, setForm] = useState<SignInForm>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<SignInErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field: keyof SignInForm,value: string,) => {
    const updatedForm = { ...form, [field]: value };

    setForm(updatedForm);

    if (hasSubmitted) {
      setErrors(validateSignIn(updatedForm));
    }
  };

  const handleSignIn = () => {
  setHasSubmitted(true);

  const validationErrors = validateSignIn(form);
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    return;
  }

  if (!registeredUser) {
    setErrors({ email: 'No account found. Please register first' });
    return;
  }

  if (
    registeredUser.email.trim().toLowerCase() !==
    form.email.trim().toLowerCase()
  ) {
    setErrors({ email: 'Invalid email address' });
    return;
  }

  if (registeredUser.password !== form.password) {
    setErrors({ password: 'Invalid password' });
    return;
  }

  dispatch(setUser(registeredUser));

};
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <CustomInput
        label="Email"
        placeholder="Enter email"
        value={form.email}
        onChangeText={value => handleChange('email', value)}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        error={errors.email}
      />

      <CustomInput
        label="Password"
        placeholder="Enter password"
        value={form.password}
        onChangeText={value => handleChange('password', value)}
        secureTextEntry={!showPassword}
        onToggleSecure={() => setShowPassword(previous => !previous)}
        autoCapitalize="none"
        error={errors.password}
      />

      <CustomButton
        title="Sign In"
        onPress={handleSignIn}
      />

      <TouchableOpacity
        onPress={() => {
          navigation.dispatch(
            StackActions.replace('SignUp')
          );
        }}
      >
        <Text style={styles.registerText}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View >
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#222',
  },

  registerText: {
    fontSize: 15,
    color: 'black',
    textAlign: 'center',
    marginTop: 15,
  },
});
