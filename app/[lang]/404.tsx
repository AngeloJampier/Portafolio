'use client';

import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft } from 'react-icons/fi';
import { useLanguage } from '@/hooks/useLanguage';
import { Language } from '@/i18n';

interface NotFoundProps {
  params: {
    lang: Language;
  };
}

export default function NotFound({ params }: NotFoundProps) {
  const { t } = useLanguage();

  const handleGoHome = () => {
    window.location.href = `/${params.lang || 'en'}/`;
  };

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
            404
          </h1>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {t('404.title') || 'Page Not Found'}
          </h2>
          <p className="text-white/70 text-lg max-w-md mx-auto leading-relaxed">
            {t('404.description') ||
              'The page you\'re looking for seems to have wandered off into the digital void. Don\'t worry, even the best developers encounter 404s!'}
          </p>
        </motion.div>

        {/* Terminal Simulation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-6 mb-8 max-w-lg mx-auto font-mono text-sm"
        >
          <div className="text-green-400 mb-2">
            <span className="text-blue-400">$</span> cd /{t('404.requestedPage') || 'requested-page'}
          </div>
          <div className="text-red-400 mb-2">
            bash: cd: /{t('404.requestedPage') || 'requested-page'}: {t('404.noSuchFile') || 'No such file or directory'}
          </div>
          <div className="text-green-400 mb-2">
            <span className="text-blue-400">$</span> ls -la
          </div>
          <div className="text-white">
            total 0<br />
            drwxr-xr-x 2 lalith lalith 4096 5/12/2025 .<br />
            drwxr-xr-x 3 lalith lalith 4096 5/12/2025 ..<br />
            -rw-r--r-- 1 lalith lalith 0 5/12/2025 {t('404.nothingHere') || 'nothing_here.txt'}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGoHome}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
          >
            <FiHome className="text-lg" />
            {t('404.goHome') || 'Go Home'}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGoBack}
            className="flex items-center justify-center gap-2 px-6 py-3 glass-button text-white font-semibold rounded-lg border border-white/20 hover:border-white/40 transition-all duration-300"
          >
            <FiArrowLeft className="text-lg" />
            {t('404.goBack') || 'Go Back'}
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
