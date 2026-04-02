import React, { useEffect } from 'react'
import { Dimensions, Image, Text, View } from 'react-native'
import { SafeScreenWrapper } from '../../components'
import { useNavigation } from '@react-navigation/native';
import SplashBackground from './SplashBackground';

const size = Dimensions.get('window').width * 0.75;

const SplashScreen = () => {
  const navigation = useNavigation<any>();

    useEffect(() => {
    const timer = setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomTab' }],
      });
    }, 3000); 

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <SafeScreenWrapper className='justify-center items-center bg-primary-900 ' >
      <SplashBackground />
      <View className="flex-1 justify-center items-center">
        <Image
          source={require("../../assets/images/mascot.png")}
          style={{height: size, width: size}}
        />
      </View>
      <View className="items-center pb-10">
        <Text className="text-primary-50 text-2xl font-semibold">
          Mero Kharcha
        </Text>
      </View>
    </SafeScreenWrapper>
  )
}

export default SplashScreen;