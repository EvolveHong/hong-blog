import React, { useState } from 'react';

const Pagination = ({ 
  current, 
  total, 
  pageSize, 
  totalPages,
  onChange,
  loading = false,
  showQuickJumper = true,
  showTotal = true 
}) => {
  const [quickJumpValue, setQuickJumpValue] = useState('');
  
  // 生成页码数组的逻辑
  const generatePageNumbers = () => {
    const delta = 2; // 当前页两侧显示的页码数
    const pages = [];
    
    if (totalPages <= 7) {
      // 总页数少于等于7页，全部显示
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // 总页数大于7页，智能省略
      if (current <= 4) {
        // 当前页在前部
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (current >= totalPages - 3) {
        // 当前页在后部
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        // 当前页在中部
        pages.push(1);
        pages.push('...');
        for (let i = current - delta; i <= current + delta; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const handlePageClick = (page) => {
    if (page !== current && !loading && page >= 1 && page <= totalPages) {
      onChange(page);
    }
  };

  const handleQuickJump = () => {
    const page = parseInt(quickJumpValue);
    if (page >= 1 && page <= totalPages && page !== current) {
      handlePageClick(page);
      setQuickJumpValue('');
    }
  };

  const handleQuickJumpKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleQuickJump();
    }
  };

  // 如果只有一页或没有数据，不显示分页
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = generatePageNumbers();

  return (
    <div className="flex flex-col items-center space-y-4 mt-8">
      {/* 页码导航 */}
      <div className="flex items-center space-x-2 flex-wrap justify-center">
        {/* 首页按钮 */}
        <button
          onClick={() => handlePageClick(1)}
          disabled={current === 1 || loading}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200 bg-white"
        >
          首页
        </button>
        
        {/* 上一页按钮 */}
        <button
          onClick={() => handlePageClick(current - 1)}
          disabled={current === 1 || loading}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200 bg-white"
        >
          上一页
        </button>
        
        {/* 页码列表 */}
        <div className="flex items-center space-x-1">
          {pageNumbers.map((page, index) => (
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => handlePageClick(page)}
                disabled={loading}
                className={`px-3 py-2 text-sm rounded-lg transition-all duration-200 min-w-[40px] ${
                  page === current
                    ? 'bg-purple-600 text-white shadow-md transform scale-105'
                    : 'border border-gray-300 bg-white hover:bg-purple-50 hover:border-purple-300 disabled:opacity-50'
                }`}
              >
                {page}
              </button>
            )
          ))}
        </div>
        
        {/* 下一页按钮 */}
        <button
          onClick={() => handlePageClick(current + 1)}
          disabled={current === totalPages || loading}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200 bg-white"
        >
          下一页
        </button>
        
        {/* 末页按钮 */}
        <button
          onClick={() => handlePageClick(totalPages)}
          disabled={current === totalPages || loading}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 hover:border-purple-300 transition-colors duration-200 bg-white"
        >
          末页
        </button>
      </div>
      
      {/* 分页信息和快速跳转 */}
      <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600">
        {/* 分页信息 */}
        {showTotal && (
          <div className="text-center sm:text-left">
            第 <span className="font-medium text-purple-600">{current}</span> 页，
            共 <span className="font-medium text-purple-600">{totalPages}</span> 页，
            总计 <span className="font-medium text-purple-600">{total}</span> 条记录
          </div>
        )}
        
        {/* 快速跳转 */}
        {showQuickJumper && totalPages > 5 && (
          <div className="flex items-center space-x-2">
            <span>跳转到</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={quickJumpValue}
              onChange={(e) => setQuickJumpValue(e.target.value)}
              onKeyPress={handleQuickJumpKeyPress}
              placeholder={current.toString()}
              className="w-16 px-2 py-1 border border-gray-300 rounded text-center focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
            />
            <span>页</span>
            <button
              onClick={handleQuickJump}
              disabled={!quickJumpValue || loading}
              className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 text-sm"
            >
              跳转
            </button>
          </div>
        )}
      </div>
      
      {/* 加载状态指示 */}
      {loading && (
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
          <span>正在加载...</span>
        </div>
      )}
    </div>
  );
};

export default Pagination; 