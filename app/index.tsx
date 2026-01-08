import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Link, useRouter } from "expo-router";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Search, Wrench, ArrowRight, Sparkles } from "lucide-react-native";
import { popularTools, toolCategories } from "../lib/tools-data";
import { useState } from "react";

export default function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = () => {
        if (searchQuery.trim()) {
            // Implement search navigation or logic here
            console.log("Searching for:", searchQuery);
        }
    };

    const latestTools = toolCategories
        .flatMap((category) => category.tools)
        .slice(-6)
        .reverse();

    return (
        <ScrollView className="flex-1 bg-background">
            {/* Hero Section */}
            <View className="relative overflow-hidden bg-muted/20 py-12 px-4">
                <View className="mx-auto max-w-4xl items-center">
                    <View className="mb-6 flex-row justify-center">
                        <View className="flex-row items-center space-x-2 rounded-full bg-primary/10 px-4 py-2">
                            <Wrench size={16} color="#262626" />
                            <Text className="text-sm font-medium text-primary ml-2">50+ Free Online Tools</Text>
                        </View>
                    </View>

                    <Text className="mb-6 text-center text-4xl font-bold tracking-tight text-foreground">
                        Your Ultimate Collection of{" "}
                        <Text className="text-primary">Free Online Tools</Text>
                    </Text>

                    <Text className="mb-8 text-center text-lg text-muted-foreground">
                        Fast, secure, and easy-to-use utilities for text processing, file conversion, image editing, calculations,
                        and SEO optimization.
                    </Text>

                    {/* Search Bar */}
                    <View className="mb-12 w-full max-w-md self-center">
                        <View className="relative">
                            <View className="absolute left-4 top-3 z-10">
                                <Search size={20} color="#808080" />
                            </View>
                            <Input
                                placeholder="Search for any tool..."
                                className="h-12 pl-12 pr-4 text-lg bg-background"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                onSubmitEditing={handleSearch}
                            />
                        </View>
                    </View>

                    {/* Quick Access */}
                    <View className="mt-4 w-full">
                        <Text className="mb-4 text-center text-sm font-medium text-muted-foreground">Quick Access:</Text>
                        <View className="flex-row flex-wrap justify-center gap-2">
                            {popularTools.slice(0, 4).map((tool) => (
                                <Link key={tool.slug} href={`/tools/${tool.category}/${tool.slug}` as any} asChild>
                                    <TouchableOpacity className="flex-row items-center rounded-full bg-background px-4 py-2 border border-border">
                                        <tool.icon size={16} color="#262626" />
                                        <Text className="ml-2 text-sm font-medium text-foreground">{tool.name}</Text>
                                    </TouchableOpacity>
                                </Link>
                            ))}
                        </View>
                    </View>
                </View>
            </View>

            {/* Popular Tools Section */}
            <View className="py-12 bg-muted/30 px-4">
                <View className="mb-8 text-center">
                    <Text className="text-2xl font-bold mb-2 text-foreground">Most Popular Tools</Text>
                    <Text className="text-muted-foreground">
                        These are our most frequently used tools, trusted by thousands of users daily.
                    </Text>
                </View>

                <View className="gap-4">
                    {popularTools.slice(0, 6).map((tool) => (
                        <Link key={tool.slug} href={`/tools/${tool.category}/${tool.slug}` as any} asChild>
                            <TouchableOpacity>
                                <Card className="active:opacity-80">
                                    <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                                        <View className="p-2 bg-primary/10 rounded-lg">
                                            <tool.icon size={20} color="#262626" />
                                        </View>
                                        <View className="flex-1">
                                            <CardTitle className="text-lg">{tool.name}</CardTitle>
                                        </View>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="mb-4">{tool.description}</CardDescription>
                                        <View className="flex-row items-center text-primary">
                                            <Text className="text-sm font-medium text-primary mr-2">Use Tool</Text>
                                            <ArrowRight size={16} color="#262626" />
                                        </View>
                                    </CardContent>
                                </Card>
                            </TouchableOpacity>
                        </Link>
                    ))}
                </View>

                <View className="mt-8 items-center">
                    <Button variant="outline" className="flex-row items-center">
                        <Text className="text-foreground font-medium mr-2">View All Tools</Text>
                        <ArrowRight size={16} color="#262626" />
                    </Button>
                </View>
            </View>

            {/* Latest Tools Section */}
            <View className="py-12 px-4">
                <View className="mb-8 text-center">
                    <View className="flex-row items-center justify-center mb-2">
                        <Sparkles size={24} color="#262626" />
                        <Text className="text-2xl font-bold ml-2 text-foreground">Latest Tools Added</Text>
                    </View>
                    <Text className="text-muted-foreground">
                        Check out our newest additions to the MegaTooler collection.
                    </Text>
                </View>

                <View className="gap-4">
                    {latestTools.map((tool) => (
                        <Link key={tool.slug} href={`/tools/${tool.category}/${tool.slug}` as any} asChild>
                            <TouchableOpacity>
                                <Card className="active:opacity-80">
                                    <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                                        <View className="p-2 bg-primary/10 rounded-lg">
                                            <tool.icon size={20} color="#262626" />
                                        </View>
                                        <View className="flex-1">
                                            <CardTitle className="text-lg">{tool.name}</CardTitle>
                                        </View>
                                        <View className="bg-secondary px-2 py-1 rounded">
                                            <Text className="text-xs font-medium text-secondary-foreground">New</Text>
                                        </View>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="mb-4">{tool.description}</CardDescription>
                                        <View className="flex-row items-center text-primary">
                                            <Text className="text-sm font-medium text-primary mr-2">Try Now</Text>
                                            <ArrowRight size={16} color="#262626" />
                                        </View>
                                    </CardContent>
                                </Card>
                            </TouchableOpacity>
                        </Link>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}
