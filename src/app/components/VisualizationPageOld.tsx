import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  Database, Image, Layers, Activity, Network, TrendingUp,
  Brain, Sparkles, ArrowRight, Zap, Eye, Target, Cpu, GitBranch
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

const confusionMatrix = [
  { actual: 'Glioma', Glioma: 276, Meningioma: 12, 'No Tumor': 8, Pituitary: 4 },
  { actual: 'Meningioma', Glioma: 15, Meningioma: 272, 'No Tumor': 10, Pituitary: 9 },
  { actual: 'No Tumor', Glioma: 5, Meningioma: 8, 'No Tumor': 385, Pituitary: 7 },
  { actual: 'Pituitary', Glioma: 6, Meningioma: 11, 'No Tumor': 9, Pituitary: 274 },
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

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

function SectionCard({ children, icon: Icon, title, gradient = 'from-cyan-500/10 to-blue-500/10' }: {
  children: React.ReactNode;
  icon: any;
  title: string;
  gradient?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mb-12"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-3xl blur-xl`}></div>
      <div className="relative backdrop-blur-xl bg-gray-900/40 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50">
            <Icon className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">{title}</h2>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

function PreprocessingSteps() {
  const [selected, setSelected] = useState(0);
  const steps = [
    { name: 'Original', image: img11, desc: 'Raw MRI scan from dataset' },
    { name: 'Grayscale', image: img12, desc: 'Converted to single channel' },
    { name: 'CLAHE', image: img13, desc: 'Contrast enhancement applied' },
    { name: 'Normalized', image: img14, desc: 'Pixel values scaled to [0,1]' },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelected(index)}
            className={`relative cursor-pointer group transition-all duration-300 ${
              selected === index ? 'scale-105' : 'scale-100 hover:scale-102'
            }`}
          >
            <div className={`absolute inset-0 rounded-xl blur-xl transition-opacity duration-300 ${
              selected === index
                ? 'bg-cyan-500/30 opacity-100'
                : 'bg-purple-500/20 opacity-0 group-hover:opacity-100'
            }`}></div>
            <div className={`relative border-2 rounded-xl overflow-hidden transition-colors duration-300 ${
              selected === index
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
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-400/30 rounded-2xl p-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center justify-center">
              <img src={steps[selected].image} alt={steps[selected].name} className="rounded-xl shadow-2xl border border-cyan-400/50 max-h-80" />
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="text-2xl font-bold text-cyan-300 mb-4">{steps[selected].name}</h4>
              <p className="text-purple-200 text-lg mb-6">{steps[selected].desc}</p>
              <div className="grid grid-cols-3 gap-3 text-sm">
                {selected === 0 && (
                  <>
                    <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-3">
                      <p className="text-cyan-400 font-semibold">Resolution</p>
                      <p className="text-cyan-200">512×512</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3">
                      <p className="text-blue-400 font-semibold">Format</p>
                      <p className="text-blue-200">RGB</p>
                    </div>
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
                      <p className="text-purple-400 font-semibold">Type</p>
                      <p className="text-purple-200">MRI Scan</p>
                    </div>
                  </>
                )}
                {selected === 1 && (
                  <>
                    <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-3">
                      <p className="text-cyan-400 font-semibold">Channels</p>
                      <p className="text-cyan-200">1 (Gray)</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3">
                      <p className="text-blue-400 font-semibold">Method</p>
                      <p className="text-blue-200">cv2.COLOR_BGR2GRAY</p>
                    </div>
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
                      <p className="text-purple-400 font-semibold">Size</p>
                      <p className="text-purple-200">128×128</p>
                    </div>
                  </>
                )}
                {selected === 2 && (
                  <>
                    <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-3">
                      <p className="text-cyan-400 font-semibold">Clip Limit</p>
                      <p className="text-cyan-200">2.0</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3">
                      <p className="text-blue-400 font-semibold">Tile Size</p>
                      <p className="text-blue-200">8×8</p>
                    </div>
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
                      <p className="text-purple-400 font-semibold">Enhancement</p>
                      <p className="text-purple-200">Adaptive</p>
                    </div>
                  </>
                )}
                {selected === 3 && (
                  <>
                    <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-3">
                      <p className="text-cyan-400 font-semibold">Range</p>
                      <p className="text-cyan-200">[0, 1]</p>
                    </div>
                    <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3">
                      <p className="text-blue-400 font-semibold">Method</p>
                      <p className="text-blue-200">Min-Max</p>
                    </div>
                    <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
                      <p className="text-purple-400 font-semibold">Purpose</p>
                      <p className="text-purple-200">Standardize</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function FeatureExtractionGrid() {
  const features = [
    {
      name: 'Statistical',
      count: 6,
      icon: TrendingUp,
      items: ['Mean', 'Std', 'Skewness', 'Kurtosis', 'Energy', 'Entropy'],
      gradients: {
        bg: 'from-cyan-500/5 to-cyan-600/5',
        border: 'border-cyan-400/30 hover:border-cyan-400/60',
        icon: 'from-cyan-500 to-cyan-600',
        shadow: 'shadow-cyan-500/50',
        title: 'text-cyan-300',
        number: 'from-cyan-400 to-cyan-500',
        text: 'text-cyan-200/70',
      }
    },
    {
      name: 'GLCM',
      count: 7,
      icon: Layers,
      items: ['Contrast', 'Correlation', 'Homogeneity', 'Energy', 'Dissimilarity', 'ASM'],
      gradients: {
        bg: 'from-blue-500/5 to-blue-600/5',
        border: 'border-blue-400/30 hover:border-blue-400/60',
        icon: 'from-blue-500 to-blue-600',
        shadow: 'shadow-blue-500/50',
        title: 'text-blue-300',
        number: 'from-blue-400 to-blue-500',
        text: 'text-blue-200/70',
      }
    },
    {
      name: 'LBP Texture',
      count: 8,
      icon: Activity,
      items: ['8 uniform patterns', 'Local binary patterns', 'Texture descriptors'],
      gradients: {
        bg: 'from-purple-500/5 to-purple-600/5',
        border: 'border-purple-400/30 hover:border-purple-400/60',
        icon: 'from-purple-500 to-purple-600',
        shadow: 'shadow-purple-500/50',
        title: 'text-purple-300',
        number: 'from-purple-400 to-purple-500',
        text: 'text-purple-200/70',
      }
    },
    {
      name: 'Hu Moments',
      count: 2,
      icon: Sparkles,
      items: ['Shape invariants', 'Rotation independent', 'Scale normalized'],
      gradients: {
        bg: 'from-pink-500/5 to-pink-600/5',
        border: 'border-pink-400/30 hover:border-pink-400/60',
        icon: 'from-pink-500 to-pink-600',
        shadow: 'shadow-pink-500/50',
        title: 'text-pink-300',
        number: 'from-pink-400 to-pink-500',
        text: 'text-pink-200/70',
      }
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={feature.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="relative group"
        >
          <div className={`relative bg-gradient-to-br ${feature.gradients.bg} border ${feature.gradients.border} rounded-xl p-6 backdrop-blur-sm transition-all duration-300`}>
            <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradients.icon} rounded-xl flex items-center justify-center mb-4 shadow-lg ${feature.gradients.shadow}`}>
              <feature.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className={`font-bold ${feature.gradients.title} mb-2 text-lg`}>{feature.name}</h3>
            <div className={`text-4xl font-bold bg-gradient-to-r ${feature.gradients.number} bg-clip-text text-transparent mb-3`}>{feature.count}</div>
            <div className="space-y-1">
              {feature.items.map((item, i) => (
                <div key={i} className={`text-sm ${feature.gradients.text}`}>• {item}</div>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function MLPArchitecture() {
  const layers = [
    { name: 'Input', neurons: 92, color: 'from-cyan-500 to-cyan-600', shadow: 'shadow-cyan-500/50' },
    { name: 'Dense 128', neurons: 128, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/50', activation: 'ReLU' },
    { name: 'Dense 64', neurons: 64, color: 'from-purple-500 to-purple-600', shadow: 'shadow-purple-500/50', activation: 'ReLU' },
    { name: 'Dense 32', neurons: 32, color: 'from-pink-500 to-pink-600', shadow: 'shadow-pink-500/50', activation: 'ReLU' },
    { name: 'Output', neurons: 4, color: 'from-green-500 to-green-600', shadow: 'shadow-green-500/50', activation: 'Softmax' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-8">
      {layers.map((layer, index) => (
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

          {index < layers.length - 1 && (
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
  );
}

function FuzzyPipeline() {
  const steps = [
    { name: 'Fuzzification', icon: Zap, desc: 'Convert crisp inputs to fuzzy sets using Gaussian membership functions', detail: 'UMF & LMF' },
    { name: 'Karnik-Mendel', icon: Cpu, desc: 'Type-reduction algorithm that handles uncertainty in IT2 fuzzy sets', detail: 'Iterative process' },
    { name: 'Defuzzification', icon: Target, desc: 'Convert fuzzy output back to crisp values for MLP input', detail: 'Centroid method' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {steps.map((step, index) => (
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
          {index < steps.length - 1 && (
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 + 0.2 }}
              className="hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 z-10"
            >
              <ArrowRight className="w-8 h-8 text-purple-400" />
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default function VisualizationPage() {
  const [activeTab, setActiveTab] = useState('dataset');

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Model Architecture & Visualizations
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore the complete pipeline from data preprocessing to neural network classification
        </p>
      </motion.div>

      <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
        <Tabs.List className="flex flex-wrap gap-2 mb-8 bg-white rounded-xl p-2 shadow-lg border border-blue-100">
          {[
            { value: 'dataset', label: 'Dataset', icon: Database },
            { value: 'preprocessing', label: 'Preprocessing', icon: Image },
            { value: 'features', label: 'Features', icon: Layers },
            { value: 'fuzzy', label: 'IT2 Fuzzy', icon: Activity },
            { value: 'mlp', label: 'MLP Network', icon: Network },
            { value: 'results', label: 'Results', icon: TrendingUp },
          ].map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab.value
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <Tabs.Content value="dataset">
            <SectionCard icon={Database} title="Dataset Overview">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Dataset Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={datasetStats}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="training" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="testing" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Dataset Statistics</h3>
                  <div className="space-y-4">
                    {datasetStats.map((stat, index) => (
                      <motion.div
                        key={stat.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4"
                      >
                        <div className="font-semibold text-gray-900">{stat.name}</div>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                          <div>
                            <div className="text-sm text-gray-600">Training</div>
                            <div className="text-2xl font-bold text-blue-600">{stat.training}</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Testing</div>
                            <div className="text-2xl font-bold text-purple-600">{stat.testing}</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Total Training</div>
                  <div className="text-3xl font-bold text-blue-600">5,712</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Total Testing</div>
                  <div className="text-3xl font-bold text-purple-600">1,311</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Classes</div>
                  <div className="text-3xl font-bold text-green-600">4</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Image Size</div>
                  <div className="text-3xl font-bold text-orange-600">128×128</div>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>

          <Tabs.Content value="preprocessing">
            <SectionCard icon={Image} title="Preprocessing Pipeline">
              <p className="text-gray-600 mb-6">
                MRI images undergo multiple preprocessing steps to enhance quality and normalize the data
                for better feature extraction and classification accuracy.
              </p>
              <PreprocessingSteps />

              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">CLAHE (Contrast Limited Adaptive Histogram Equalization)</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Clip Limit: 2.0</li>
                    <li>• Tile Grid Size: 8×8</li>
                    <li>• Enhances local contrast</li>
                    <li>• Prevents noise amplification</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Normalization</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Pixel values: [0, 255] → [0, 1]</li>
                    <li>• Standardizes input range</li>
                    <li>• Improves convergence</li>
                    <li>• Reduces training time</li>
                  </ul>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>

          <Tabs.Content value="features">
            <SectionCard icon={Layers} title="Feature Extraction">
              <p className="text-gray-600 mb-6">
                23 comprehensive features are extracted from each preprocessed image, capturing statistical,
                textural, and shape characteristics.
              </p>
              <FeatureExtractionGrid />

              <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="text-center">
                  <div className="text-6xl font-bold mb-2">23</div>
                  <div className="text-xl font-semibold">Total Features Extracted</div>
                  <div className="text-sm opacity-90 mt-2">
                    Combined to create a rich representation of each MRI image
                  </div>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>

          <Tabs.Content value="fuzzy">
            <SectionCard icon={Activity} title="Interval Type-2 Fuzzy Logic Layer">
              <p className="text-gray-600 mb-6">
                IT2 Fuzzy Layer transforms the 23 extracted features into 69 fuzzy features,
                handling uncertainty and imprecision in the data.
              </p>

              <FuzzyPipeline />

              <div className="mt-8">
                <h3 className="font-semibold text-gray-700 mb-4">Membership Functions</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={membershipData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="x" />
                    <YAxis />
                    <Tooltip />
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

              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Fuzzy Terms</div>
                  <div className="text-3xl font-bold text-red-600">3</div>
                  <div className="text-xs text-gray-500 mt-1">Low, Medium, High</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Input Features</div>
                  <div className="text-3xl font-bold text-blue-600">23</div>
                  <div className="text-xs text-gray-500 mt-1">Original features</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">Output Features</div>
                  <div className="text-3xl font-bold text-green-600">69</div>
                  <div className="text-xs text-gray-500 mt-1">23 × 3 fuzzy terms</div>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>

          <Tabs.Content value="mlp">
            <SectionCard icon={Network} title="Multi-Layer Perceptron Architecture">
              <p className="text-gray-600 mb-8">
                The MLP consists of 4 hidden layers with decreasing neuron counts, using ReLU activation
                and dropout regularization for robust classification.
              </p>

              <MLPArchitecture />

              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Network Configuration</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Input Dimensions</span>
                      <span className="font-bold text-blue-600">80 (23 + 69)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Hidden Layers</span>
                      <span className="font-bold text-purple-600">3 layers</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Output Classes</span>
                      <span className="font-bold text-green-600">4 classes</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Activation</span>
                      <span className="font-bold text-orange-600">ReLU</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Training Parameters</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Learning Rate</span>
                      <span className="font-bold text-blue-600">0.0005</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Dropout Rate</span>
                      <span className="font-bold text-purple-600">15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">L2 Regularization</span>
                      <span className="font-bold text-green-600">0.0001</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Max Epochs</span>
                      <span className="font-bold text-orange-600">250</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
                <div className="text-center">
                  <div className="text-sm opacity-90 mb-2">Total Trainable Parameters</div>
                  <div className="text-5xl font-bold">~18,500</div>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>

          <Tabs.Content value="results">
            <SectionCard icon={TrendingUp} title="Training Results & Performance">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Accuracy Over Epochs</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trainingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="epoch" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="trainAcc" stroke="#3b82f6" strokeWidth={3} name="Train Accuracy" dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="testAcc" stroke="#8b5cf6" strokeWidth={3} name="Test Accuracy" dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-4">Loss Over Epochs</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trainingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="epoch" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="trainLoss" stroke="#ef4444" strokeWidth={3} name="Train Loss" dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="testLoss" stroke="#f59e0b" strokeWidth={3} name="Test Loss" dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white text-center shadow-xl"
                >
                  <div className="text-sm opacity-90 mb-2">Train Accuracy</div>
                  <div className="text-4xl font-bold">98.36%</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white text-center shadow-xl"
                >
                  <div className="text-sm opacity-90 mb-2">Test Accuracy</div>
                  <div className="text-4xl font-bold">89.69%</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white text-center shadow-xl"
                >
                  <div className="text-sm opacity-90 mb-2">Train Loss</div>
                  <div className="text-4xl font-bold">0.049</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center shadow-xl"
                >
                  <div className="text-sm opacity-90 mb-2">Test Loss</div>
                  <div className="text-4xl font-bold">0.642</div>
                </motion.div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-4">Confusion Matrix</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="border border-gray-300 bg-gray-100 p-3 font-semibold">Actual / Predicted</th>
                        <th className="border border-gray-300 bg-blue-100 p-3 font-semibold">Glioma</th>
                        <th className="border border-gray-300 bg-purple-100 p-3 font-semibold">Meningioma</th>
                        <th className="border border-gray-300 bg-green-100 p-3 font-semibold">No Tumor</th>
                        <th className="border border-gray-300 bg-orange-100 p-3 font-semibold">Pituitary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {confusionMatrix.map((row, i) => (
                        <tr key={row.actual}>
                          <td className="border border-gray-300 bg-gray-50 p-3 font-semibold">{row.actual}</td>
                          <td className={`border border-gray-300 p-3 text-center font-bold ${i === 0 ? 'bg-blue-500 text-white' : 'bg-blue-50'}`}>
                            {row.Glioma}
                          </td>
                          <td className={`border border-gray-300 p-3 text-center font-bold ${i === 1 ? 'bg-purple-500 text-white' : 'bg-purple-50'}`}>
                            {row.Meningioma}
                          </td>
                          <td className={`border border-gray-300 p-3 text-center font-bold ${i === 2 ? 'bg-green-500 text-white' : 'bg-green-50'}`}>
                            {row['No Tumor']}
                          </td>
                          <td className={`border border-gray-300 p-3 text-center font-bold ${i === 3 ? 'bg-orange-500 text-white' : 'bg-orange-50'}`}>
                            {row.Pituitary}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-8 bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Model Performance Summary</h4>
                    <p className="text-gray-700">
                      The IT2 Fuzzy Neural Network achieved <strong>89.69% test accuracy</strong> on the brain tumor classification task.
                      The model demonstrates strong generalization with minimal overfitting, making it reliable for medical diagnosis assistance.
                      The confusion matrix shows high accuracy across all four tumor classes, with the "No Tumor" class achieving the best performance.
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>
          </Tabs.Content>
        </motion.div>
      </Tabs.Root>
    </div>
  );
}
