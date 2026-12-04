"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";
import React from "react";

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Avoid hydration mismatch — render nothing theme-specific until mounted
    const currentTheme = mounted ? theme : undefined;

    const handleThemeChange = (newTheme: string) => {
        setTheme(newTheme);
    };

    return (
        <div className="flex flex-1 flex-col w-2xl">
            <div className="@container/main flex flex-1 flex-col gap-2">
                <div className={"flex flex-col gap-4 p-4 md:gap-6 md:p-6"}>
                    <Card className={"[--card-spacing:--spacing(6)]"}>
                        <CardHeader>
                            <CardTitle>
                                Dark Mode
                            </CardTitle>
                            <CardDescription>
                                Toggle Dark Mode
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className={"flex flex-col justify-evenly items-center gap-4"}>
                                <div className="flex items-center w-full justify-between">
                                    <Switch id="light-mode"
                                        checked={currentTheme === "light"}
                                        className={"cursor-pointer"}
                                        onCheckedChange={(checked) => {
                                            if (checked) handleThemeChange("light");
                                        }} />
                                    <Label htmlFor="light-mode">Light Mode</Label>
                                </div>
                                <div className="flex items-center w-full justify-between">
                                    <Switch id="dark-mode"
                                        checked={currentTheme === "dark"}
                                        className={"cursor-pointer"}
                                        onCheckedChange={(checked) => {
                                            if (checked) handleThemeChange("dark");
                                        }} />
                                    <Label htmlFor="dark-mode">Dark Mode</Label>
                                </div>
                                <div className="flex items-center w-full justify-between">
                                    <Switch id="system"
                                        checked={currentTheme === "system"}
                                        className={"cursor-pointer"}
                                        onCheckedChange={(checked) => {
                                            if (checked) handleThemeChange("system");
                                        }} />
                                    <Label htmlFor="system">System</Label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}