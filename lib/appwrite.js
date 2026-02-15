import {Clint,Account,Avatars} from 'react-native-appwrite'

export const client = new Clint()
    .setPlatform('dev.hv.vapp') 
    .setProject('69884e150001ba378c21') // Your project ID


    export const account = new Account(client)
    export const avatars = new Avatars(client)