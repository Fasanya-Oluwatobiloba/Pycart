import React from 'react';
import { View, Text } from 'react-native';
import { CheckCircle } from 'lucide-react-native';

interface Step {
  title: string;
  description?: string;
  status: 'completed' | 'current' | 'pending';
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  showConnectors?: boolean;
  showDescriptions?: boolean;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  orientation = 'horizontal',
  showConnectors = true,
  showDescriptions = true,
  className = '',
}) => {
  const getStepStatus = (index: number): Step['status'] => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'current';
    return 'pending';
  };

  const renderHorizontalStepper = () => (
    <View className={`flex-row justify-between ${className}`}>
      {steps.map((step, index) => {
        const status = getStepStatus(index);
        const isLast = index === steps.length - 1;

        return (
          <View key={index} className="flex-1 items-center">
            <View className="flex-row items-center">
              {/* Step Circle */}
              <View
                className={`
                  w-8 h-8 rounded-full items-center justify-center
                  ${status === 'completed' ? 'bg-primary-500' : ''}
                  ${status === 'current' ? 'bg-primary-500/20 border-2 border-primary-500' : ''}
                  ${status === 'pending' ? 'bg-dark-700 border-2 border-dark-600' : ''}
                `}
              >
                {status === 'completed' ? (
                  <CheckCircle size={16} color="#ffffff" />
                ) : (
                  <Text
                    className={`
                      font-bold
                      ${status === 'current' ? 'text-primary-500' : 'text-gray-500'}
                    `}
                  >
                    {index + 1}
                  </Text>
                )}
              </View>

              {/* Connector */}
              {!isLast && showConnectors && (
                <View
                  className={`
                    flex-1 h-0.5 mx-2
                    ${index < currentStep ? 'bg-primary-500' : 'bg-dark-700'}
                  `}
                />
              )}
            </View>

            {/* Step Info */}
            <View className="mt-2 items-center">
              <Text
                className={`
                  text-sm font-medium
                  ${status === 'completed' || status === 'current' ? 'text-white' : 'text-gray-500'}
                `}
              >
                {step.title}
              </Text>
              {showDescriptions && step.description && (
                <Text className="text-gray-500 text-xs text-center mt-1">
                  {step.description}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );

  const renderVerticalStepper = () => (
    <View className={`space-y-6 ${className}`}>
      {steps.map((step, index) => {
        const status = getStepStatus(index);
        const isLast = index === steps.length - 1;

        return (
          <View key={index} className="flex-row">
            {/* Step Circle & Connector */}
            <View className="items-center mr-4">
              <View
                className={`
                  w-8 h-8 rounded-full items-center justify-center
                  ${status === 'completed' ? 'bg-primary-500' : ''}
                  ${status === 'current' ? 'bg-primary-500/20 border-2 border-primary-500' : ''}
                  ${status === 'pending' ? 'bg-dark-700 border-2 border-dark-600' : ''}
                `}
              >
                {status === 'completed' ? (
                  <CheckCircle size={16} color="#ffffff" />
                ) : (
                  <Text
                    className={`
                      font-bold
                      ${status === 'current' ? 'text-primary-500' : 'text-gray-500'}
                    `}
                  >
                    {index + 1}
                  </Text>
                )}
              </View>

              {!isLast && showConnectors && (
                <View
                  className={`
                    w-0.5 flex-1 my-2
                    ${index < currentStep ? 'bg-primary-500' : 'bg-dark-700'}
                  `}
                />
              )}
            </View>

            {/* Step Content */}
            <View className="flex-1 pb-6">
              <Text
                className={`
                  text-base font-semibold mb-1
                  ${status === 'completed' || status === 'current' ? 'text-white' : 'text-gray-500'}
                `}
              >
                {step.title}
              </Text>
              {showDescriptions && step.description && (
                <Text className="text-gray-400 text-sm">
                  {step.description}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );

  return orientation === 'horizontal' 
    ? renderHorizontalStepper() 
    : renderVerticalStepper();
};