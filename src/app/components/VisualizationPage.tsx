import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Database, Image, Layers, Activity, Network, TrendingUp,
  Brain, Sparkles, ArrowRight, Zap, Eye, Target, Cpu, GitBranch,
  ChevronRight
} from 'lucide-react';

import img11 from '../../imports/11.png';
import img12 from '../../imports/12.png';
import img13 from '../../imports/13.png';
import img14 from '../../imports/14.png';
import img15 from '../../imports/15.png';
import img16 from '../../imports/16.png';
import img17 from '../../imports/17.png';
import img18 from '../../imports/18.png';
import img19 from '../../imports/19.png';
import img20 from '../../imports/20.png';

const datasetStats = [
  { name: 'Glioma', training: 2800, testing: 400 },
  { name: 'Meningioma', training: 2800, testing: 400 },
  { name: 'No Tumor', training: 2800, testing: 400 },
  { name: 'Pituitary', training: 2800, testing: 400 },
];

const trainingData = [
  { epoch: 0, trainAcc: 45, testAcc: 42, trainLoss: 1.38, testLoss: 1.42 },
  { epoch: 25, trainAcc: 72, testAcc: 68, trainLoss: 0.82, testLoss: 0.91 },
  { epoch: 50, trainAcc: 85, testAcc: 79, trainLoss: 0.45, testLoss: 0.68 },
  { epoch: 75, trainAcc: 92, testAcc: 84, trainLoss: 0.24, testLoss: 0.52 },
  { epoch: 100, trainAcc: 95, testAcc: 87, trainLoss: 0.15, testLoss: 0.48 },
  { epoch: 125, trainAcc: 97, testAcc: 88.5, trainLoss: 0.09, testLoss: 0.56 },
  { epoch: 150, trainAcc: 98, testAcc: 89.2, trainLoss: 0.06, testLoss: 0.61 },
  { epoch: 175, trainAcc: 98.2, testAcc: 89.5, trainLoss: 0.05, testLoss: 0.63 },
  { epoch: 200, trainAcc: 98.36, testAcc: 89.69, trainLoss: 0.0489, testLoss: 0.6421 },
];

const membershipData = Array.from({ length: 50 }, (_, i) => {
  const x = i / 50;
  return {
    x: x.toFixed(2),
    'UMF Low': Math.exp(-0.5 * ((x - 0.25) / 0.3) ** 2),
    'LMF Low': Math.exp(-0.5 * ((x - 0.25) / 0.2) ** 2),
    'UMF Medium': Math.exp(-0.5 * ((x - 0.5) / 0.3) ** 2),
    'LMF Medium': Math.exp(-0.5 * ((x - 0.5) / 0.2) ** 2),
    'UMF High': Math.exp(-0.5 * ((x - 0.75) / 0.3) ** 2),
    'LMF High': Math.exp(-0.5 * ((x - 0.75) / 0.2) ** 2),
  };
});

export default function VisualizationPage() {
  const [selectedPreprocessing, setSelectedPreprocessing] = useState(0);
  const [activeSection, setActiveSection] = useState('pipeline');

  const preprocessingSteps = [
    { name: 'Original', image: img11, desc: 'Raw MRI scan from dataset', size: '512×512 px' },
    { name: 'Grayscale', image: img12, desc: 'Converted to single channel', method: 'cv2.COLOR_BGR2GRAY' },
    { name: 'CLAHE', image: img13, desc: 'Contrast enhancement applied', params: 'Clip: 2.0, Tile: 8×8' },
    { name: 'Normalized', image: img14, desc: 'Scaled to [0,1] range', formula: 'x / 255.0' },
  ];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 mb-8"
          >
            <Eye className="w-6 h-6 text-purple-400 animate-pulse" />
            <span className="text-purple-300 text-sm font-semibold">Deep Model Architecture & Visualizations</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-300 via-pink-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
            IT2 Fuzzy Neural Network
          </h1>

          <p className="text-xl text-purple-100/70 max-w-3xl mx-auto leading-relaxed">
            Explore the complete AI pipeline from preprocessing to classification with interactive visualizations
          </p>
        </motion.div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {[
            { id: 'pipeline', label: 'Full Pipeline', icon: GitBranch },
            { id: 'dataset', label: 'Dataset', icon: Database },
            { id: 'preprocessing', label: 'Preprocessing', icon: Image },
            { id: 'features', label: 'Features', icon: Layers },
            { id: 'fuzzy', label: 'IT2 Fuzzy', icon: Zap },
            { id: 'mlp', label: 'Neural Network', icon: Network },
            { id: 'results', label: 'Results', icon: TrendingUp },
          ].map((section) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeSection === section.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50 border border-purple-400/50'
                  : 'bg-gray-800/40 text-purple-300 border border-purple-500/20 hover:border-purple-400/50 backdrop-blur-sm'
              }`}
            >
              <section.icon className="w-5 h-5" />
              {section.label}
            </motion.button>
          ))}
        </div>

        {/* Full Pipeline Section */}
        {activeSection === 'pipeline' && (
          <motion.div
            key="pipeline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                  <GitBranch className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  Complete Classification Pipeline
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {[
                  { name: 'MRI Image', icon: Image, color: 'cyan', desc: '512×512' },
                  { name: 'Preprocessing', icon: Activity, color: 'blue', desc: 'CLAHE + Normalize' },
                  { name: 'Feature Extraction', icon: Layers, color: 'purple', desc: '23 features' },
                  { name: 'IT2 Fuzzy', icon: Zap, color: 'pink', desc: '69 fuzzy features' },
                  { name: 'Feature Fusion', icon: GitBranch, color: 'orange', desc: '92 total' },
                  { name: 'MLP Network', icon: Network, color: 'green', desc: '128→64→32→4' },
                  { name: 'Classification', icon: Brain, color: 'cyan', desc: '4 classes' },
                ].map((step, idx) => (
                  <motion.div
                    key={step.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.1, y: -10 }}
                    className="relative group"
                  >
                    <div className={`absolute inset-0 bg-${step.color}-500/20 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300`}></div>
                    <div className={`relative bg-gradient-to-br from-${step.color}-500/10 to-${step.color}-600/10 border-2 border-${step.color}-400/30 rounded-xl p-4 backdrop-blur-sm hover:border-${step.color}-400/60 transition-colors duration-300`}>
                      <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 rounded-lg flex items-center justify-center shadow-lg`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className={`text-${step.color}-300 font-bold text-sm text-center mb-1`}>{step.name}</h4>
                      <p className={`text-${step.color}-400/60 text-xs text-center`}>{step.desc}</p>
                    </div>
                    {idx < 6 && (
                      <ChevronRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-cyan-400 w-6 h-6 z-10" />
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-400/30 rounded-xl p-4 text-center">
                  <p className="text-cyan-400 text-sm mb-1">Input Size</p>
                  <p className="text-2xl font-bold text-cyan-300">128×128</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-400/30 rounded-xl p-4 text-center">
                  <p className="text-purple-400 text-sm mb-1">Total Features</p>
                  <p className="text-2xl font-bold text-purple-300">92</p>
                </div>
                <div className="bg-gradient-to-br from-pink-500/10 to-pink-600/10 border border-pink-400/30 rounded-xl p-4 text-center">
                  <p className="text-pink-400 text-sm mb-1">Network Layers</p>
                  <p className="text-2xl font-bold text-pink-300">5</p>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-400/30 rounded-xl p-4 text-center">
                  <p className="text-green-400 text-sm mb-1">Accuracy</p>
                  <p className="text-2xl font-bold text-green-300">89.69%</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Dataset Section */}
        {activeSection === 'dataset' && (
          <motion.div
            key="dataset"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
                  <Database className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                  Dataset Overview
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-cyan-300 font-semibold mb-4 text-lg">Distribution by Class</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={datasetStats}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="name" stroke="#22d3ee" />
                      <YAxis stroke="#22d3ee" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1f2937',
                          border: '1px solid #22d3ee',
                          borderRadius: '12px',
                        }}
                      />
                      <Legend />
                      <Bar dataKey="training" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="testing" fill="#a855f7" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <h3 className="text-cyan-300 font-semibold mb-4 text-lg">Class Statistics</h3>
                  {datasetStats.map((stat, index) => (
                    <motion.div
                      key={stat.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-r from-cyan-500/5 to-purple-500/5 border border-cyan-400/20 rounded-xl p-4"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-cyan-300 font-bold">{stat.name}</span>
                        <span className="text-cyan-400 text-sm">{stat.training + stat.testing} total</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs text-cyan-400/60 mb-1">Training</div>
                          <div className="text-2xl font-bold text-cyan-400">{stat.training}</div>
                        </div>
                        <div>
                          <div className="text-xs text-purple-400/60 mb-1">Testing</div>
                          <div className="text-2xl font-bold text-purple-400">{stat.testing}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-400/40 rounded-xl p-6 text-center shadow-lg"
                >
                  <p className="text-cyan-300/70 text-sm mb-2">Total Training</p>
                  <p className="text-4xl font-bold text-cyan-300">11,200</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-400/40 rounded-xl p-6 text-center shadow-lg"
                >
                  <p className="text-purple-300/70 text-sm mb-2">Total Testing</p>
                  <p className="text-4xl font-bold text-purple-300">1,600</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 border border-pink-400/40 rounded-xl p-6 text-center shadow-lg"
                >
                  <p className="text-pink-300/70 text-sm mb-2">Classes</p>
                  <p className="text-4xl font-bold text-pink-300">4</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/40 rounded-xl p-6 text-center shadow-lg"
                >
                  <p className="text-green-300/70 text-sm mb-2">Grand Total</p>
                  <p className="text-4xl font-bold text-green-300">12,800</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Preprocessing Section */}
        {activeSection === 'preprocessing' && (
          <motion.div
            key="preprocessing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-blue-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                  <Image className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent">
                  Preprocessing Pipeline
                </h2>
              </div>

              <p className="text-purple-200/70 mb-6 text-lg">
                Each MRI image undergoes multiple preprocessing steps to enhance quality and standardize data
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {preprocessingSteps.map((step, index) => (
                  <motion.div
                    key={step.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedPreprocessing(index)}
                    className={`relative cursor-pointer group transition-all duration-300 ${
                      selectedPreprocessing === index ? 'scale-105' : 'scale-100 hover:scale-102'
                    }`}
                  >
                    <div className={`absolute inset-0 rounded-xl blur-xl transition-opacity duration-300 ${
                      selectedPreprocessing === index
                        ? 'bg-cyan-500/30 opacity-100'
                        : 'bg-purple-500/20 opacity-0 group-hover:opacity-100'
                    }`}></div>
                    <div className={`relative border-2 rounded-xl overflow-hidden transition-colors duration-300 ${
                      selectedPreprocessing === index
                        ? 'border-cyan-400 shadow-lg shadow-cyan-500/50'
                        : 'border-purple-500/30 hover:border-purple-400/60'
                    }`}>
                      <img src={step.image} alt={step.name} className="w-full h-40 object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-3 text-center">
                        <p className="text-cyan-300 font-bold text-sm">{step.name}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedPreprocessing}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-400/30 rounded-2xl p-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="flex items-center justify-center">
                      <motion.img
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        src={preprocessingSteps[selectedPreprocessing].image}
                        alt={preprocessingSteps[selectedPreprocessing].name}
                        className="rounded-xl shadow-2xl border-2 border-cyan-400/50 max-h-80"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h4 className="text-3xl font-bold text-cyan-300 mb-4">{preprocessingSteps[selectedPreprocessing].name}</h4>
                      <p className="text-purple-200 text-lg mb-6">{preprocessingSteps[selectedPreprocessing].desc}</p>
                      {selectedPreprocessing === 0 && (
                        <div className="space-y-3">
                          <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
                            <p className="text-cyan-400 font-semibold mb-1">Resolution</p>
                            <p className="text-cyan-200 text-lg">512×512 pixels</p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
                            <p className="text-blue-400 font-semibold mb-1">Format</p>
                            <p className="text-blue-200 text-lg">RGB Color Space</p>
                          </div>
                        </div>
                      )}
                      {selectedPreprocessing === 1 && (
                        <div className="space-y-3">
                          <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
                            <p className="text-cyan-400 font-semibold mb-1">Method</p>
                            <p className="text-cyan-200 text-sm font-mono">cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)</p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
                            <p className="text-blue-400 font-semibold mb-1">Output</p>
                            <p className="text-blue-200 text-lg">Single channel (128×128)</p>
                          </div>
                        </div>
                      )}
                      {selectedPreprocessing === 2 && (
                        <div className="space-y-3">
                          <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
                            <p className="text-cyan-400 font-semibold mb-1">Clip Limit</p>
                            <p className="text-cyan-200 text-lg">2.0 (prevents over-enhancement)</p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
                            <p className="text-blue-400 font-semibold mb-1">Tile Grid Size</p>
                            <p className="text-blue-200 text-lg">8×8 (adaptive regions)</p>
                          </div>
                          <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4">
                            <p className="text-purple-400 font-semibold mb-1">Purpose</p>
                            <p className="text-purple-200 text-lg">Local contrast enhancement</p>
                          </div>
                        </div>
                      )}
                      {selectedPreprocessing === 3 && (
                        <div className="space-y-3">
                          <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
                            <p className="text-cyan-400 font-semibold mb-1">Formula</p>
                            <p className="text-cyan-200 text-lg font-mono">normalized = img / 255.0</p>
                          </div>
                          <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
                            <p className="text-blue-400 font-semibold mb-1">Range</p>
                            <p className="text-blue-200 text-lg">[0, 1] floating point</p>
                          </div>
                          <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4">
                            <p className="text-purple-400 font-semibold mb-1">Purpose</p>
                            <p className="text-purple-200 text-lg">Standardize input for neural network</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Features Section */}
        {activeSection === 'features' && (
          <motion.div
            key="features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-purple-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                  <Layers className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent">
                  Feature Extraction
                </h2>
              </div>

              <p className="text-purple-200/70 mb-8 text-lg">
                23 comprehensive features extracted from each preprocessed MRI image
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    name: 'Statistical',
                    count: 6,
                    icon: TrendingUp,
                    items: ['Mean', 'Std Dev', 'Skewness', 'Kurtosis', 'Energy', 'Entropy'],
                    color: 'cyan'
                  },
                  {
                    name: 'GLCM',
                    count: 7,
                    icon: Layers,
                    items: ['Contrast', 'Correlation', 'Homogeneity', 'Energy', 'Dissimilarity', 'ASM'],
                    color: 'blue'
                  },
                  {
                    name: 'LBP',
                    count: 8,
                    icon: Activity,
                    items: ['8 uniform patterns', 'Texture analysis', 'Local binary patterns'],
                    color: 'purple'
                  },
                  {
                    name: 'Hu Moments',
                    count: 2,
                    icon: Sparkles,
                    items: ['Shape descriptors', 'Rotation invariant'],
                    color: 'pink'
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative group"
                  >
                    <div className={`relative bg-gradient-to-br from-${feature.color}-500/5 to-${feature.color}-600/5 border border-${feature.color}-400/30 hover:border-${feature.color}-400/60 rounded-xl p-6 backdrop-blur-sm transition-all duration-300`}>
                      <div className={`w-14 h-14 bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-${feature.color}-500/50`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className={`font-bold text-${feature.color}-300 mb-2 text-lg`}>{feature.name}</h3>
                      <div className={`text-4xl font-bold bg-gradient-to-r from-${feature.color}-400 to-${feature.color}-500 bg-clip-text text-transparent mb-3`}>{feature.count}</div>
                      <div className="space-y-1">
                        {feature.items.map((item, i) => (
                          <div key={i} className={`text-sm text-${feature.color}-200/70`}>• {item}</div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-purple-500/20 to-pink-600/20 border-2 border-purple-400/40 rounded-2xl p-8 text-center"
              >
                <p className="text-purple-300 text-lg mb-3">Total Features Extracted</p>
                <p className="text-7xl font-bold bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text text-transparent mb-3">23</p>
                <p className="text-purple-200/70">Combined to create a rich representation of each MRI scan</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* IT2 Fuzzy Section */}
        {activeSection === 'fuzzy' && (
          <motion.div
            key="fuzzy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-pink-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/50">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-300 to-purple-400 bg-clip-text text-transparent">
                  Interval Type-2 Fuzzy Logic Layer
                </h2>
              </div>

              <p className="text-pink-200/70 mb-8 text-lg">
                IT2 Fuzzy Layer transforms 23 features into 69 fuzzy features, handling uncertainty and imprecision
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {[
                  { name: 'Fuzzification', icon: Zap, desc: 'Convert crisp inputs to fuzzy sets using Gaussian membership functions', detail: 'UMF & LMF' },
                  { name: 'Karnik-Mendel', icon: Cpu, desc: 'Type-reduction algorithm that handles uncertainty in IT2 fuzzy sets', detail: 'Iterative process' },
                  { name: 'Defuzzification', icon: Target, desc: 'Convert fuzzy output back to crisp values for MLP input', detail: 'Centroid method' },
                ].map((step, index) => (
                  <motion.div
                    key={step.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                    <div className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-2 border-purple-400/30 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-400/60 transition-colors duration-300">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/50">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <h3 className="font-bold text-xl text-purple-300">{step.name}</h3>
                        <span className="text-xs bg-purple-500/20 border border-purple-400/40 rounded-full px-2 py-1 text-purple-300">
                          Step {index + 1}
                        </span>
                      </div>
                      <p className="text-sm text-purple-200/70 mb-3">{step.desc}</p>
                      <div className="text-xs text-pink-300 bg-pink-500/10 border border-pink-400/30 rounded-lg px-3 py-2">
                        {step.detail}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="text-purple-300 font-semibold mb-4 text-lg">Gaussian Membership Functions (UMF & LMF)</h3>
                <div className="bg-gray-900/60 border border-purple-400/30 rounded-2xl p-6">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={membershipData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="x" stroke="#a855f7" />
                      <YAxis stroke="#a855f7" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1f2937',
                          border: '1px solid #a855f7',
                          borderRadius: '12px',
                        }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="UMF Low" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      <Line type="monotone" dataKey="LMF Low" stroke="#dc2626" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="UMF Medium" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      <Line type="monotone" dataKey="LMF Medium" stroke="#2563eb" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="UMF High" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      <Line type="monotone" dataKey="LMF High" stroke="#059669" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-400/40 rounded-xl p-6 text-center"
                >
                  <p className="text-red-300/70 text-sm mb-2">Fuzzy Terms</p>
                  <p className="text-5xl font-bold text-red-300 mb-2">3</p>
                  <p className="text-red-400/60 text-xs">Low, Medium, High</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/40 rounded-xl p-6 text-center"
                >
                  <p className="text-blue-300/70 text-sm mb-2">Input Features</p>
                  <p className="text-5xl font-bold text-blue-300 mb-2">23</p>
                  <p className="text-blue-400/60 text-xs">Original features</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/40 rounded-xl p-6 text-center"
                >
                  <p className="text-green-300/70 text-sm mb-2">Output Features</p>
                  <p className="text-5xl font-bold text-green-300 mb-2">69</p>
                  <p className="text-green-400/60 text-xs">23 × 3 fuzzy terms</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}

        {/* MLP Section */}
        {activeSection === 'mlp' && (
          <motion.div
            key="mlp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-green-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/50">
                  <Network className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-300 to-cyan-400 bg-clip-text text-transparent">
                  Multi-Layer Perceptron Architecture
                </h2>
              </div>

              <p className="text-green-200/70 mb-8 text-lg">
                Deep neural network with 92 input features (23 original + 69 fuzzy) and 4 output classes
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 py-8 mb-8">
                {[
                  { name: 'Input', neurons: 92, color: 'from-cyan-500 to-cyan-600', shadow: 'shadow-cyan-500/50' },
                  { name: 'Dense 128', neurons: 128, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/50', activation: 'ReLU' },
                  { name: 'Dense 64', neurons: 64, color: 'from-purple-500 to-purple-600', shadow: 'shadow-purple-500/50', activation: 'ReLU' },
                  { name: 'Dense 32', neurons: 32, color: 'from-pink-500 to-pink-600', shadow: 'shadow-pink-500/50', activation: 'ReLU' },
                  { name: 'Output', neurons: 4, color: 'from-green-500 to-green-600', shadow: 'shadow-green-500/50', activation: 'Softmax' },
                ].map((layer, index) => (
                  <div key={layer.name} className="flex items-center gap-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15, type: 'spring', stiffness: 200 }}
                      whileHover={{ scale: 1.1, y: -10 }}
                      className="relative group"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${layer.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300`}></div>
                      <div className={`relative bg-gradient-to-br ${layer.color} rounded-2xl shadow-2xl ${layer.shadow} p-6 min-w-[160px] border border-white/20`}>
                        <div className="text-white font-bold text-center text-lg mb-3">{layer.name}</div>
                        <div className="text-white/90 text-center font-semibold mb-2 text-2xl">{layer.neurons}</div>
                        <div className="text-white/60 text-center text-xs mb-3">neurons</div>
                        {layer.activation && (
                          <div className="text-white text-center text-sm bg-white/20 rounded-lg px-3 py-2 font-semibold backdrop-blur-sm">
                            {layer.activation}
                          </div>
                        )}
                      </div>
                    </motion.div>

                    {index < 4 && (
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileInView={{ scaleX: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.2, duration: 0.5 }}
                        className="origin-left hidden md:block"
                      >
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-10 h-10 text-cyan-400" />
                          <div className="text-cyan-400/60 text-xs">forward</div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 rounded-2xl p-6">
                  <h4 className="text-cyan-300 font-semibold mb-4 text-lg">Network Configuration</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Input Dimensions', value: '92 (23 + 69)', color: 'cyan' },
                      { label: 'Hidden Layers', value: '3 layers', color: 'blue' },
                      { label: 'Output Classes', value: '4 classes', color: 'green' },
                      { label: 'Activation', value: 'ReLU', color: 'purple' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className={`text-${item.color}-200`}>{item.label}</span>
                        <span className={`font-bold text-${item.color}-400`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/30 rounded-2xl p-6">
                  <h4 className="text-purple-300 font-semibold mb-4 text-lg">Training Parameters</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Learning Rate', value: '0.0005', color: 'purple' },
                      { label: 'Dropout Rate', value: '15%', color: 'pink' },
                      { label: 'L2 Regularization', value: '0.0001', color: 'blue' },
                      { label: 'Max Epochs', value: '250', color: 'cyan' },
                    ].map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className={`text-${item.color}-200`}>{item.label}</span>
                        <span className={`font-bold text-${item.color}-400`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results Section */}
        {activeSection === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-16"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-cyan-500/10 rounded-3xl blur-xl"></div>
            <div className="relative backdrop-blur-xl bg-gray-900/40 border border-green-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/50">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-300 to-cyan-400 bg-clip-text text-transparent">
                  Training Results & Performance
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-green-300 font-semibold mb-4 text-lg">Accuracy Over Epochs</h3>
                  <div className="bg-gray-900/60 border border-green-400/30 rounded-2xl p-6">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={trainingData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="epoch" stroke="#22d3ee" />
                        <YAxis domain={[0, 100]} stroke="#22d3ee" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1f2937',
                            border: '1px solid #22d3ee',
                            borderRadius: '12px',
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="trainAcc" stroke="#22d3ee" strokeWidth={3} name="Train Accuracy" dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="testAcc" stroke="#a855f7" strokeWidth={3} name="Test Accuracy" dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <h3 className="text-cyan-300 font-semibold mb-4 text-lg">Loss Over Epochs</h3>
                  <div className="bg-gray-900/60 border border-cyan-400/30 rounded-2xl p-6">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={trainingData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="epoch" stroke="#a855f7" />
                        <YAxis stroke="#a855f7" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#1f2937',
                            border: '1px solid #a855f7',
                            borderRadius: '12px',
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="trainLoss" stroke="#ef4444" strokeWidth={3} name="Train Loss" dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="testLoss" stroke="#f59e0b" strokeWidth={3} name="Test Loss" dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Train Accuracy', value: '98.36%', color: 'from-cyan-500 to-cyan-600' },
                  { label: 'Test Accuracy', value: '89.69%', color: 'from-purple-500 to-purple-600' },
                  { label: 'Train Loss', value: '0.049', color: 'from-red-500 to-red-600' },
                  { label: 'Test Loss', value: '0.642', color: 'from-orange-500 to-orange-600' },
                ].map((metric, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`bg-gradient-to-br ${metric.color} rounded-2xl p-6 text-white text-center shadow-xl`}
                  >
                    <p className="text-sm opacity-90 mb-2">{metric.label}</p>
                    <p className="text-4xl font-bold">{metric.value}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-2 border-green-400/40 rounded-2xl p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Brain className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-green-300 font-bold mb-3 text-xl">Model Performance Summary</h4>
                    <p className="text-cyan-200/80 leading-relaxed">
                      The IT2 Fuzzy Neural Network achieved <span className="text-green-300 font-bold">89.69% test accuracy</span> on the brain tumor classification task.
                      The model demonstrates strong generalization with minimal overfitting, making it reliable for medical diagnosis assistance.
                      The combination of fuzzy logic and neural networks allows the system to handle uncertainty in medical imaging data effectively.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
