import { useState } from 'react';
import { FaSearch, FaFilter, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const DataTable = ({
  columns,
  data,
  onSearch,
  onFilter,
  onRowClick,
  actions,
  loading = false
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  // حساب الصفحات
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-12 bg-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* شريط البحث والفلترة */}
      {(onSearch || onFilter) && (
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            {onSearch && (
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="بحث..."
                  className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#f78b9b]"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              </div>
            )}
            {onFilter && (
              <button className="px-4 py-2 border border-gray-200 rounded-xl text-gray-600 hover:bg-[#f78b9b]/5 hover:text-[#f78b9b] transition-all flex items-center gap-2">
                <FaFilter size={16} />
                <span>تصفية</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* الجدول */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={index}
                  className={`text-right px-4 py-3 text-xs font-medium text-gray-500 ${
                    col.width ? `w-${col.width}` : ''
                  }`}
                >
                  {col.header}
                </th>
              ))}
              {actions && <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 w-24">الإجراءات</th>}
            </tr>
          </thead>
          <tbody>
            {currentItems.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => onRowClick && onRowClick(row)}
                className="border-b border-gray-100 hover:bg-[#f78b9b]/5 transition-colors cursor-pointer"
              >
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-4 py-3">
                    {col.render ? col.render(row[col.field], row) : row[col.field]}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      {actions.map((action, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.stopPropagation();
                            action.onClick(row);
                          }}
                          className={`p-2 rounded-lg transition-all ${
                            action.className || 'text-gray-500 hover:bg-gray-100'
                          }`}
                          title={action.label}
                        >
                          {action.icon}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}

            {currentItems.length === 0 && (
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-8">
                  <div className="text-4xl mb-3">📊</div>
                  <p className="text-gray-400">لا توجد بيانات للعرض</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ترقيم الصفحات */}
      {totalPages > 1 && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            عرض {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, data.length)} من {data.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaChevronRight size={10} />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-lg text-xs ${
                  currentPage === i + 1
                    ? 'bg-[#f78b9b] text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:bg-[#f78b9b] hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-[#f78b9b] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaChevronLeft size={10} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;