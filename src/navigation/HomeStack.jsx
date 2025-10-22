import React from 'react';
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from '../screen/Main/HomeScreen';
import EmployeeDasScreen from '../screen/Main/Employee/EmployeeDasScreen';
import EmployeeList from '../screen/Main/Employee/EmployeeList';
import EmployeeEditScreen from '../screen/Main/Employee/EmployeeEditeScreen';


const Stack = createStackNavigator();
const HomeStack = () => {
    return (
        <>
                <Stack.Navigator>
                   
                    <Stack.Screen name="Home" component={HomeScreen}  options={{
                        headerShown: false
                    }} />
                    <Stack.Screen name="EmployeeDasScreen" component={EmployeeDasScreen}  options={{
                        headerShown: false
                    }} />
                    <Stack.Screen name="EmployeeList" component={EmployeeList}  options={{
                        headerShown: false
                    }} />

                    <Stack.Screen name="EmployeeEditScreen" component={EmployeeEditScreen}  options={{
                        headerShown: false
                    }} />

                   
                    {/* <Stack.Screen name="ClockIn" component={CheckInScreen}  options={{
                        headerShown: false
                    }} />
                  <Stack.Screen name="Details" component={DetailsScreen}  options={{
                        headerShown: false
                    }} /> */}
                </Stack.Navigator>
        </>
    );
}

export default HomeStack;