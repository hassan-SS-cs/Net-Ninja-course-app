import { View, Text } from 'react-native'
import React from 'react'

const Spacer = ({height = 40, width = "100%"}) =>{
  return (
    <View style={{height: height, width: width}} />
  )
}
export default Spacer
