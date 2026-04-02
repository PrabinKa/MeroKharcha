import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle, G, Polygon } from 'react-native-svg';
import { colors } from '../../theme/colors';

const { width, height } = Dimensions.get('window');

const Star = ({ x, y, size = 1, rotate = 0, opacity = 1 }: { x: number, y: number, size: number, rotate?: number, opacity?: number }) => (
    <G transform={`translate(${x}, ${y})`}>
        <Polygon
            points="10,1 12,8 20,8 13.5,12.5 16,20 10,15 4,20 6.5,12.5 0,8 8,8"
            fill={colors.primary['50']}
            opacity={opacity}
            transform={`translate(10,10) rotate(${rotate}) translate(-10,-10) scale(${size})`}
        />
    </G>
);

const SplashBackground = () => {

    return (
        <View style={StyleSheet.absoluteFill}>
            <Svg width={width} height={height}>

                {/* Clouds */}
                <Circle cx="20" cy="190" r="40" fill={colors.primary['800']} />
                <Circle cx="55" cy="180" r="45" fill={colors.primary['800']} />
                <Circle cx="40" cy="210" r="30" fill={colors.primary['800']} />
                <Circle cx="80" cy="210" r="30" fill={colors.primary['800']} />
                <Circle cx="100" cy="190" r="35" fill={colors.primary['800']} />

                <Circle cx="200" cy="140" r="35" fill={colors.primary['800']} />
                <Circle cx="220" cy="150" r="30" fill={colors.primary['800']} />
                <Circle cx="260" cy="145" r="40" fill={colors.primary['800']} />
                <Circle cx="300" cy="155" r="30" fill={colors.primary['800']} />
                <Circle cx="220" cy="115" r="27" fill={colors.primary['800']} />
                <Circle cx="255" cy="105" r="35" fill={colors.primary['800']} />
                <Circle cx="305" cy="115" r="25" fill={colors.primary['800']} />
                <Circle cx="335" cy="140" r="25" fill={colors.primary['800']} />


                {/* Stars */}
                <Star x={60} y={100} size={0.5} opacity={0.7} />
                <Star x={55} y={300} size={0.8} rotate={20} opacity={0.7} />
                <Star x={300} y={200} size={1} opacity={0.7} rotate={30} />
            </Svg>
        </View>
    );
};

export default SplashBackground;