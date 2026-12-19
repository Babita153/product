import { CommonActions, StackActions } from '@react-navigation/native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, } from 'react-native';

import { CustomButton, CustomInput } from '../../components';
import { useAppDispatch } from '../../hooks';
import { registerUser } from '../../redux/userSlice';
import { SignUpErrors, validateSignUp } from '../../utils/validators';


type SignUpForm = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  gender: string;
};

const SignUp = ({ navigation }: any) => {
  const dispatch = useAppDispatch();

  const [eye, setEye] = useState(false);
  const [eye1, setEye1] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});

  const [form, setForm] = useState<SignUpForm>({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    gender: '',
  });

  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleChange = (field: keyof SignUpForm, value: string) => {
    const updatedForm = { ...form, [field]: value };
    setForm(updatedForm);

    if (hasSubmitted) {
      setErrors(validateSignUp(updatedForm));
    }
  };

  const handleSignUp = () => {
    setHasSubmitted(true);

    const validationErrors = validateSignUp(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const user = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      password: form.password,
      gender: form.gender.trim(),
      profileImage: null,
    };

    dispatch(registerUser(user));

    navigation.dispatch(
      CommonActions.reset({
        index: 0, 
        routes: [{ name: 'AppNavigator'}],
      })
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Sign Up</Text>

        <CustomInput
          label="Name"
          placeholder="Enter name"
          value={form.name}
          onChangeText={value => handleChange('name', value)}
          error={errors.name}
        />

        <CustomInput
          label="Email"
          placeholder="Enter email"
          value={form.email}
          onChangeText={value => handleChange('email', value)}
          keyboardType="email-address"
          autoCapitalize="none"
          error={errors.email}
        />

        <CustomInput
          label="Phone Number"
          placeholder="Enter phone number"
          value={form.phone}
          onChangeText={value => handleChange('phone', value)}
          keyboardType="phone-pad"
          maxLength={10}
          error={errors.phone}
        />

        <CustomInput
          label="Gender"
          placeholder="Enter gender"
          value={form.gender}
          onChangeText={value => handleChange('gender', value)}
          error={errors.gender}
        />

        <CustomInput
          label="Password"
          placeholder="Enter password"
          value={form.password}
          onChangeText={value => handleChange('password', value)}
          secureTextEntry={!eye}
          onToggleSecure={() => setEye(prev => !prev)}
          autoCapitalize="none"
          error={errors.password}
        />

        <CustomInput
          label="Confirm Password"
          placeholder="Confirm password"
          value={form.confirmPassword}
          onChangeText={value =>
            handleChange('confirmPassword', value)
          }
          secureTextEntry={!eye1}
          onToggleSecure={() => setEye1(prev => !prev)}
          autoCapitalize="none"
          error={errors.confirmPassword}
        />

        <CustomButton
          title="Sign Up"
          onPress={handleSignUp}
        />

        <TouchableOpacity
          onPress={() => {
                    navigation.dispatch(
                      StackActions.replace('SignIn')
                    );
                  }}
        >
          <Text style={styles.registerText}>
            Already have an account? Sign In
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 10,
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
