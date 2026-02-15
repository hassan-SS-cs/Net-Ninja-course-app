import { StyleSheet, Pressable,Text, TouchableWithoutFeedback,Keyboard} from 'react-native'
import Spacer from '../../components/Spacer'
import { Colors } from '../../constants/Colors'

// themed components
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import { Link } from 'expo-router'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { useState } from 'react'
const Login = () => {

    const[email,setEmail] = useState('')
    const[password,setPassword] = useState('')
    const handleSubmit = () => {
        // handle login logic here
        console.log('login form submitted',email,password);
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemedView style={styles.container}>
   <Spacer />
      <ThemedText title={true} style={styles.title}>
        Login to your account
        </ThemedText>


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
        <Text style={{color: '#f2f2f2'}}>Login</Text>
    </ThemedButton>
        <Spacer height={10} />
        <Link href='/register'>
        <ThemedText style ={{textAlign: 'center'}}>Don't have an account? Register</ThemedText>
        </Link>
       
<Link href="/" replace> 
  <ThemedText style={{ textAlign: 'center' }}>Back to Home</ThemedText>
</Link>


    </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Login

const styles = StyleSheet.create({

title:{
    fontSize: 20,
    fontWeight: 'bold', 
    marginBottom: 20,    
},

container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

},
btn:{
    backgroundColor: Colors.primary,
    padding:15 ,
    borderRadius: 8,
},
pressed:{
    opacity: 0.75,
}

})