'use client';

import { motion } from 'framer-motion';

export default function ProjectDataNotice() {
  return (
    <motion.div
      className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-start gap-4">
        <motion.span
          className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          info
        </motion.span>
        
        <div>
          <h3 className="font-bold text-blue-900 dark:text-blue-100 mb-2">
            🚀 Sẵn sàng cập nhật dữ liệu thật!
          </h3>
          
          <p className="text-blue-700 dark:text-blue-300 text-sm leading-relaxed mb-3">
            Trang này hiện đang hiển thị dữ liệu mẫu. Bạn có thể gửi thông tin các dự án thật của mình và tôi sẽ cập nhật ngay lập tức.
          </p>
          
          <div className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
            <p>📋 <strong>Thông tin cần:</strong> Tên dự án, mô tả, công nghệ, links, features</p>
            <p>🖼️ <strong>Hình ảnh:</strong> Screenshots hoặc mockups (tùy chọn)</p>
            <p>⚡ <strong>Cập nhật:</strong> Nhanh chóng và an toàn</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}