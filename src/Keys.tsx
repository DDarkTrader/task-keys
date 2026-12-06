import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    // Состояние для данных (чтобы сохранять изменения)
    const [data, setData] = useState<IItem[]>(initialData);
    // ID элемента, который сейчас редактируется
    const [editingId, setEditingId] = useState<number | null>(null);
    // Временное значение для поля ввода
    const [editValue, setEditValue] = useState('');

    // Сортировка данных (создаем копию, чтобы не мутировать состояние)
    const sortedData = [...data].sort((a, b) => {
        if (sorting === 'ASC') {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    const handleStartEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleSave = (id: number) => {
        setData((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, name: editValue } : item,
            ),
        );
        setEditingId(null);
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    return (
        <div>
            {sortedData.map((item) => (
                // ВАЖНО: key={item.id}, а не index!
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSave(item.id);
                                if (e.key === 'Escape') handleCancel();
                            }}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => handleStartEdit(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
