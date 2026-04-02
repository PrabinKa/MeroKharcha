import React, { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface SafeScreenWrapperProps {
  children: ReactNode;
  className?: string;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const SafeScreenWrapper: React.FC<SafeScreenWrapperProps> = ({
  children,
  className,
  edges = ['top', 'bottom', 'left', 'right'],
}) => {
  return (
    <SafeAreaView className={`flex-1 bg-primary-50 ${className}`} edges={edges}>
      {children}
    </SafeAreaView>
  );
};