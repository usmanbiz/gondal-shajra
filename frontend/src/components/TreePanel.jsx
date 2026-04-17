import { useEffect, useRef, useState } from 'react';
import Tree from 'react-d3-tree';
import api from '../services/api';

function DetailCard({ person }) {
  if (!person) {
    return <div className="card">تفصیل دیکھنے کے لیے کسی فرد پر کلک کریں۔</div>;
  }

  return (
    <div className="card">
      <h3>{person.name}</h3>
      <p>جنس: {person.gender || '-'}</p>
      <p>تاریخ پیدائش: {person.date_of_birth ? new Date(person.date_of_birth).toLocaleDateString('ur-PK') : '-'}</p>
      <p>والد: {person.father_id?.name || '-'}</p>
      <p>والدہ: {person.mother_id?.name || '-'}</p>
      <p>شریک حیات: {person.spouses?.map((s) => s.name).join('، ') || '-'}</p>
      <a className="btn" href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/person/${person._id}/export-pdf`} target="_blank" rel="noreferrer">پی ڈی ایف ڈاؤن لوڈ کریں</a>
    </div>
  );
}

export default function TreePanel() {
  const containerRef = useRef(null);
  const [translate, setTranslate] = useState({ x: 500, y: 80 });
  const [treeData, setTreeData] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);

  useEffect(() => {
    if (containerRef.current) {
      setTranslate({
        x: containerRef.current.offsetWidth / 2,
        y: 80
      });
    }

    api.get('/person/tree').then((res) => setTreeData(res.data));
  }, []);

  const onNodeClick = async (nodeDatum) => {
    if (!nodeDatum?.id) return;
    const res = await api.get(`/person/${nodeDatum.id}`);
    setSelectedPerson(res.data);
  };

  return (
    <div className="tree-layout">
      <div className="tree-canvas" ref={containerRef}>
        {treeData.length > 0 ? (
          <Tree
            data={treeData}
            translate={translate}
            orientation="vertical"
            collapsible
            onNodeClick={onNodeClick}
            pathFunc="step"
          />
        ) : (
          <p className="card">کوئی ڈیٹا موجود نہیں۔</p>
        )}
      </div>
      <DetailCard person={selectedPerson} />
    </div>
  );
}
