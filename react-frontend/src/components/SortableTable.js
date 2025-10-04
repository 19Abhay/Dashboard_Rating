import React, { useState } from 'react';

const SortableTable = ({ data, columns, onDelete }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedData = React.useMemo(() => {
    let sortableItems = [...data];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <table>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col} onClick={() => requestSort(col)}>
              {col.charAt(0).toUpperCase() + col.slice(1)} {sortConfig.key === col ? (sortConfig.direction === 'asc' ? '↑' : '↓') : ''}
            </th>
          ))}
          {onDelete && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {sortedData.map(item => (
          <tr key={item.id}>
            {columns.map(col => <td key={col}>{item[col]}</td>)}
            {onDelete && <td><button className="btn-delete" onClick={() => onDelete(item.id)}>Delete</button></td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;
