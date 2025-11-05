import React from 'react';
import { Link } from 'react-router-dom';
import { 
    RiArrowRightLine, 
    RiSeedlingLine, 
    RiPlantLine, 
    RiLeafLine,
    RiDropLine,
    RiTempHotLine,
    RiWaterFlashLine
} from 'react-icons/ri';

const Banner = () => {
    // Sensor data - In future, fetch this from database/API
    const sensorData = {
        soilMoisture: {
            value: 72,
            unit: '%',
            status: 'Good',
            optimalRange: '60-80%',
            color: 'blue',
            icon: RiDropLine,
            barWidth: '72%'
        },
        temperature: {
            value: 24,
            unit: '°C',
            status: 'Perfect',
            optimalRange: '20-30°C',
            color: 'orange',
            icon: RiTempHotLine,
            barWidth: '65%' // Relative to scale (24°C out of ~37°C max display)
        },
        waterLevel: {
            value: 850,
            unit: 'L',
            status: 'Full',
            capacity: 1000,
            optimalRange: 'Capacity: 1000L',
            color: 'cyan',
            icon: RiWaterFlashLine,
            barWidth: '85%' // 850/1000 = 85%
        }
    };

    // Function to determine status color based on sensor values
    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'good':
            case 'perfect':
            case 'full':
                return 'text-green-600 dark:text-green-400';
            case 'warning':
            case 'low':
                return 'text-yellow-600 dark:text-yellow-400';
            case 'critical':
            case 'empty':
                return 'text-red-600 dark:text-red-400';
            default:
                return 'text-gray-600 dark:text-gray-400';
        }
    };

    return (
        <section className="relative bg-linear-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 text-green-200 dark:text-green-800">
                    <RiLeafLine size={60} />
                </div>
                <div className="absolute top-32 right-20 text-blue-200 dark:text-blue-800">
                    <RiPlantLine size={40} />
                </div>
                <div className="absolute bottom-20 left-32 text-green-300 dark:text-green-700">
                    <RiSeedlingLine size={50} />
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-6 lg:space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium">
                            <RiSeedlingLine size={16} />
                            <span>Smart Agriculture Solutions</span>
                        </div>

                        {/* Hero Heading */}
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                                Grow Smarter with{' '}
                                <span className="bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                                    KrishiNeer
                                </span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed max-w-lg">
                                Transform your farming experience with cutting-edge technology, expert guidance, and intelligent plant management solutions.
                            </p>
                        </div>

                        {/* Description */}
                        <div className="space-y-4">
                            
                            
                            {/* Feature Points */}
                            <div className="flex flex-wrap gap-4 text-sm">
                                <div className="flex items-center space-x-2 text-green-700 dark:text-green-400">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Smart Plant Monitoring</span>
                                </div>
                                <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-400">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>Weather Intelligence</span>
                                </div>
                                <div className="flex items-center space-x-2 text-purple-700 dark:text-purple-400">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Expert Consultation</span>
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link 
                                to="/my-plants" 
                                className="inline-flex items-center justify-center px-8 py-4 bg-linear-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 group"
                            >
                                <span>Explore More</span>
                                <RiArrowRightLine className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
                            </Link>
                            <Link 
                                to="/blogs" 
                                className="inline-flex items-center justify-center px-8 py-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-semibold rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-green-500 dark:hover:border-green-500 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 pt-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">50K+</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Happy Farmers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">1M+</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Plants Monitored</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">95%</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative lg:order-last">
                        <div className="relative">
                            {/* Sensor Data Chart Container */}
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6">
                                {/* Chart Header */}
                                <div className="text-center mb-6">
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                                        Live Sensor Data
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Sign up to monitor your farm
                                    </p>
                                </div>

                                {/* Bar Chart */}
                                <div className="space-y-6">
                                    {/* Soil Moisture */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className={`p-2 bg-${sensorData.soilMoisture.color}-100 dark:bg-${sensorData.soilMoisture.color}-900/30 rounded-lg`}>
                                                    <sensorData.soilMoisture.icon className={`text-${sensorData.soilMoisture.color}-600 dark:text-${sensorData.soilMoisture.color}-400`} size={20} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-800 dark:text-white">
                                                        Soil Moisture
                                                    </div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                        Optimal: {sensorData.soilMoisture.optimalRange}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-lg font-bold text-${sensorData.soilMoisture.color}-600 dark:text-${sensorData.soilMoisture.color}-400`}>
                                                    {sensorData.soilMoisture.value}{sensorData.soilMoisture.unit}
                                                </div>
                                                <div className={`text-xs ${getStatusColor(sensorData.soilMoisture.status)}`}>
                                                    {sensorData.soilMoisture.status}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                            <div 
                                                className={`bg-linear-to-r from-${sensorData.soilMoisture.color}-500 to-${sensorData.soilMoisture.color}-600 h-3 rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: sensorData.soilMoisture.barWidth }}
                                            ></div>
                                        </div>
                                    </div>

                                    {/* Temperature */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className={`p-2 bg-${sensorData.temperature.color}-100 dark:bg-${sensorData.temperature.color}-900/30 rounded-lg`}>
                                                    <sensorData.temperature.icon className={`text-${sensorData.temperature.color}-600 dark:text-${sensorData.temperature.color}-400`} size={20} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-800 dark:text-white">
                                                        Temperature
                                                    </div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                        Optimal: {sensorData.temperature.optimalRange}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-lg font-bold text-${sensorData.temperature.color}-600 dark:text-${sensorData.temperature.color}-400`}>
                                                    {sensorData.temperature.value}{sensorData.temperature.unit}
                                                </div>
                                                <div className={`text-xs ${getStatusColor(sensorData.temperature.status)}`}>
                                                    {sensorData.temperature.status}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                            <div 
                                                className={`bg-linear-to-r from-${sensorData.temperature.color}-500 to-${sensorData.temperature.color}-600 h-3 rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: sensorData.temperature.barWidth }}
                                            ></div>
                                        </div>
                                    </div>

                                    {/* Water Tank Level */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <div className={`p-2 bg-${sensorData.waterLevel.color}-100 dark:bg-${sensorData.waterLevel.color}-900/30 rounded-lg`}>
                                                    <sensorData.waterLevel.icon className={`text-${sensorData.waterLevel.color}-600 dark:text-${sensorData.waterLevel.color}-400`} size={20} />
                                                </div>
                                                <div>
                                                    <div className="text-sm font-medium text-gray-800 dark:text-white">
                                                        Water Tank
                                                    </div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                        {sensorData.waterLevel.optimalRange}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`text-lg font-bold text-${sensorData.waterLevel.color}-600 dark:text-${sensorData.waterLevel.color}-400`}>
                                                    {sensorData.waterLevel.value}{sensorData.waterLevel.unit}
                                                </div>
                                                <div className={`text-xs ${getStatusColor(sensorData.waterLevel.status)}`}>
                                                    {sensorData.waterLevel.status}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                            <div 
                                                className={`bg-linear-to-r from-${sensorData.waterLevel.color}-500 to-${sensorData.waterLevel.color}-600 h-3 rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: sensorData.waterLevel.barWidth }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>

                                {/* Chart Footer */}
                                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center justify-between">
                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                            Last updated: 2 min ago
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                            <span className="text-xs text-gray-600 dark:text-gray-300">
                                                From our Database
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Live Monitoring</span>
                                </div>
                            </div>

                            <div className="absolute -bottom-15 -left-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
                                <div className="text-center">
                                    <div className="text-lg font-bold text-green-600 dark:text-green-400">98%</div>
                                    <div className="text-xs text-gray-600 dark:text-gray-400">Crop Health</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;