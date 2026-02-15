import { Keyboard, StyleSheet,Text, TouchableWithoutFeedback} from 'react-native'
import Spacer from '../../components/Spacer'
import { Link } from 'expo-router'
import { useState } from 'react'

// themed components
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
const Register = () => {
    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const handleSubmit = () => {
        // handle registration logic here
        console.log('registration form submitted',email,password);
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
           <Spacer height={110} />

      <ThemedText title={true} style={styles.title}>
        Register for an account
        </ThemedText>

<Spacer height={10}/>
 <ThemedTextInput 
        style={{width: '70%',height: 40, marginBottom: 20,}}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
        />
        <ThemedTextInput
        style={{width: '70%',height: 40, marginBottom: 20,}}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
        />
<ThemedButton 
    onPress={handleSubmit}
    >
        <Text style={{color: '#f2f2f2'}}>Register</Text>
    </ThemedButton>

        <Spacer height={100} />
        <Link href='/login'>
        <ThemedText style ={{textAlign: 'center'}}>Already have an account? Login</ThemedText>
        </Link>

    </ThemedView>
        </TouchableWithoutFeedback>
  )
}

export default Register

const styles = StyleSheet.create({

title:{
    fontSize: 20,
    fontWeight: 'bold',     
},

container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

},


})