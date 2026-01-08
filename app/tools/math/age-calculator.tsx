import { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Stack } from "expo-router";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Label } from "../../../components/ui/Label";
import { Calendar, Clock } from "lucide-react-native";

export default function AgeCalculator() {
    const [birthDate, setBirthDate] = useState("");
    const [ageResult, setAgeResult] = useState<string | null>(null);

    const calculateAge = () => {
        if (!birthDate) {
            setAgeResult("Please enter your birth date.");
            return;
        }

        const birth = new Date(birthDate);
        const today = new Date();

        if (isNaN(birth.getTime())) {
            setAgeResult("Invalid date format. Use YYYY-MM-DD.");
            return;
        }

        if (birth > today) {
            setAgeResult("Birth date cannot be in the future.");
            return;
        }

        let years = today.getFullYear() - birth.getFullYear();
        let months = today.getMonth() - birth.getMonth();
        let days = today.getDate() - birth.getDate();

        if (days < 0) {
            months--;
            days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        setAgeResult(`${years} years, ${months} months, and ${days} days old.`);
    };

    return (
        <ScrollView className="flex-1 bg-background p-4">
            <Stack.Screen options={{ title: "Age Calculator" }} />
            <Card>
                <CardHeader>
                    <View className="flex-row items-center space-x-2 gap-2">
                        <Calendar size={20} color="#262626" />
                        <CardTitle>Age Calculator</CardTitle>
                    </View>
                    <CardDescription>Calculate your exact age in years, months, and days.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 gap-4">
                    <View className="space-y-2 gap-2">
                        <Label>Your Birth Date (YYYY-MM-DD)</Label>
                        <Input
                            placeholder="YYYY-MM-DD"
                            value={birthDate}
                            onChangeText={setBirthDate}
                            keyboardType="numbers-and-punctuation"
                        />
                    </View>
                    <Button onPress={calculateAge} className="w-full flex-row gap-2">
                        <Clock size={16} color="#fcfcfc" />
                        <Text className="text-primary-foreground font-medium">Calculate Age</Text>
                    </Button>
                    {ageResult && (
                        <View className="p-4 bg-muted rounded-lg items-center mt-4">
                            <Text className="text-lg font-semibold text-foreground">{ageResult}</Text>
                        </View>
                    )}
                </CardContent>
            </Card>
        </ScrollView>
    );
}
