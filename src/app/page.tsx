'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, MapPin, Network, Tractor, FlaskConical, Factory, Smartphone, ArrowRight, AlertTriangle } from 'lucide-react';
import { ClayCard } from '@/components/ui/ClayCard';
import { FloatingElement } from '@/components/FloatingElement';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-forest-900 overflow-x-hidden selection:bg-turmeric/30 selection:text-forest-900 font-sans">

      {/* --- Header / Nav --- */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-forest-500" />
          <span className="text-2xl font-bold tracking-tight">AyuTrace</span>
        </div>
        <button
          onClick={() => document.getElementById('command-center')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-sm font-medium hover:text-forest-500 transition-colors"
        >
          Secure Portal <ArrowRight className="inline w-4 h-4 ml-1" />
        </button>
      </header>

      {/* --- A. Beautiful Sci-Fi Organic Hero Section --- */}
      <section className="relative pt-32 pb-32 px-6 md:px-12 flex flex-col items-center text-center overflow-hidden">

        {/* Soft Sci-Fi Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-full pointer-events-none opacity-60 z-0">
          <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] bg-tech/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-turmeric/10 rounded-full blur-[120px] mix-blend-multiply"></div>
          <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[300px] h-[300px] bg-forest-500/10 rounded-full blur-[80px]"></div>
        </div>

        {/* Floating Organic-Tech Visual */}
        <div className="relative mb-12 z-10 hidden sm:flex justify-center items-center w-64 h-64 select-none">
          {/* Slowly rotating holographic orbit ring */}
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.05, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-tech/30 border-dashed"
          />
          {/* Inner reverse rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 rounded-full border border-turmeric/20 border-dotted"
          />

          {/* Center Soft Clay Sphere */}
          <FloatingElement duration={6} yOffset={10} className="relative w-32 h-32 rounded-full bg-white shadow-[inset_-10px_-10px_20px_rgba(0,0,0,0.03),10px_10px_20px_rgba(209,217,230,0.6)] flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-transparent via-white/80 to-white mix-blend-overlay"></div>
            <Leaf className="w-12 h-12 text-forest-500 relative z-10" />
            {/* Tiny soft glowing core */}
            <div className="absolute w-6 h-6 bg-tech rounded-full blur-xl opacity-60 mix-blend-screen"></div>
          </FloatingElement>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 w-full max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-md text-forest-900 text-sm font-mono mb-8 border border-slate-200/50 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-tech animate-pulse shadow-[0_0_8px_rgba(100,204,197,0.8)]"></span>
            Hyperledger Network Synced
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tighter text-forest-900 leading-[1.1]">
            Trace the <span className="bg-linear-to-r from-forest-500 to-tech bg-clip-text text-transparent drop-shadow-sm">Roots</span><br />of Wellness.
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
            The world's first clay-to-cloud traceability engine for Ayurveda. Securing trust from seedling to supplement.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center mt-8">
            <button
              onClick={() => router.push('/simulation/consumer')}
              className="px-8 py-4 bg-forest-900 text-white font-medium rounded-2xl hover:bg-forest-700 shadow-lg shadow-forest-900/20 hover:shadow-forest-900/30 hover:-translate-y-0.5 transition-all text-lg flex items-center justify-center gap-2 group"
            >
              Verify Product Batch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById('command-center')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/80 backdrop-blur-sm text-forest-900 font-medium rounded-2xl border border-slate-200 hover:border-tech/50 hover:bg-white shadow-sm hover:shadow-md hover:shadow-tech/10 transition-all text-lg flex items-center justify-center gap-2 group"
            >
              <Network className="w-5 h-5 text-tech group-hover:scale-110 transition-transform" />
              Access Nodes
            </button>
          </div>
        </motion.div>
      </section>

      {/* --- C. The Solution (Infographics) --- */}
      <section className="py-24 px-6 md:px-12 bg-white border-y border-slate-100 relative overflow-hidden">
        {/* Subtle background tech accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-50 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tech/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="space-y-12">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Cryptographic Proof of Purity.</h2>
                <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                  We blend nature's organic processes with immutable Sci-Fi logic. Every physical step is mirrored mathematically on the blockchain.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="p-3 h-fit bg-forest-500/10 rounded-xl">
                    <MapPin className="w-6 h-6 text-forest-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Geo-Spatial Harvest</h3>
                    <p className="text-slate-600">Farmer coordinates and time-stamps are permanently embedded into the ledger at the moment of extraction.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 h-fit bg-turmeric/10 rounded-xl">
                    <ShieldCheck className="w-6 h-6 text-turmeric" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Automated Quality Gates</h3>
                    <p className="text-slate-600">Smart contracts instantly reject any batch that fails independent laboratory thresholds for moisture and toxins.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 h-fit bg-tech/10 rounded-xl">
                    <Network className="w-6 h-6 text-tech" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Immutable Network</h3>
                    <p className="text-slate-600">No single entity can alter the history. The factory, the lab, and the farmer share a single source of truth.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Generated AI Image Display */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 group"
              >
                <Image
                  src="/clay_microscope_tech_1772013644631.png"
                  alt="3D claymorphism render of a futuristic microscope examining a glowing golden turmeric root"
                  width={800}
                  height={800}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/10 border border-white/20 p-4 rounded-xl text-white">
                  <p className="font-mono text-sm tracking-wider uppercase mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-turmeric animate-pulse"></span>
                    Node Active
                  </p>
                  <p className="font-medium">Laboratory Module: Smart validation sequence.</p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* --- D. Command Center (Role Selector) --- */}
      <section id="command-center" className="py-24 px-6 md:px-12 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-forest-900">Secure Network Portal</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8">
              Select your authorized node below to enter the live supply chain simulation.
            </p>

            {/* Demo Warning Banner */}
            <div className="bg-turmeric/10 border border-turmeric/30 rounded-2xl p-5 max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-4 text-left shadow-sm">
              <div className="p-3 bg-white/50 rounded-full shrink-0 shadow-sm border border-turmeric/20">
                <AlertTriangle className="w-6 h-6 text-turmeric" />
              </div>
              <div>
                <h4 className="font-bold text-forest-900 mb-1 text-center sm:text-left">Demonstration Purposes Only</h4>
                <p className="text-sm text-slate-600 leading-relaxed text-center sm:text-left">
                  The interface showcased in these simulation portals is engineered to strictly demonstrate <strong>how our decentralized architecture operates</strong> beneath the surface. It does not reflect the final commercial user interface, which will be further refined.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* 1. Farmer Node */}
            <ClayCard hoverEffect={true} className="bg-white group cursor-pointer border border-slate-100" onClick={() => router.push('/simulation/farmer')}>
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-full bg-forest-500/10 flex items-center justify-center mb-6 group-hover:bg-forest-500 group-hover:text-white transition-colors duration-300">
                    <Tractor className="w-6 h-6 text-forest-500 group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Cultivator</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">Register new yields with GPS coordinates onto the ledger.</p>
                </div>
                <div className="flex items-center text-sm font-semibold text-forest-500 group-hover:translate-x-1 transition-transform">
                  Initialize Node <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </ClayCard>

            {/* 2. Lab Node */}
            <ClayCard hoverEffect={true} className="bg-white group cursor-pointer border border-slate-100" onClick={() => router.push('/simulation/lab')}>
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-full bg-tech/10 flex items-center justify-center mb-6 group-hover:bg-tech group-hover:text-white transition-colors duration-300">
                    <FlaskConical className="w-6 h-6 text-tech group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Laboratory</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">Validate quality metrics and trigger smart contract approvals.</p>
                </div>
                <div className="flex items-center text-sm font-semibold text-tech group-hover:translate-x-1 transition-transform">
                  Initialize Node <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </ClayCard>

            {/* 3. Manufacturer Node */}
            <ClayCard hoverEffect={true} className="bg-white group cursor-pointer border border-slate-100" onClick={() => router.push('/simulation/manufacturer')}>
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-full bg-turmeric/10 flex items-center justify-center mb-6 group-hover:bg-turmeric group-hover:text-white transition-colors duration-300">
                    <Factory className="w-6 h-6 text-turmeric group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Factory</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">Process greenlit inventory and mint authentic consumer QRs.</p>
                </div>
                <div className="flex items-center text-sm font-semibold text-turmeric group-hover:translate-x-1 transition-transform">
                  Initialize Node <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </ClayCard>

            {/* 4. Consumer Node */}
            <ClayCard hoverEffect={true} className="bg-forest-900 text-white group cursor-pointer border border-forest-800" onClick={() => router.push('/simulation/consumer')}>
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-forest-900 transition-colors duration-300">
                    <Smartphone className="w-6 h-6 text-white group-hover:text-forest-900" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Consumer</h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-6">Scan finished products to view their immutable history.</p>
                </div>
                <div className="flex items-center text-sm font-semibold text-white/90 group-hover:translate-x-1 transition-transform">
                  View Ledger <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </ClayCard>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-200">
        <p>AyuTrace Prototype © {new Date().getFullYear()}</p>
      </footer>

    </div>
  );
}
