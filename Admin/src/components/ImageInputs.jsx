import React from 'react'

export default function ImageInputs({ value = [], onChange }) {
  const handleFile = (index, file) => {
    const next = [...(value || [])]
    next[index] = file || null
    onChange(next)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{ border: '1px dashed #ccc', padding: 12, borderRadius: 8 }}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFile(i, e.target.files?.[0])}
          />
          {value?.[i] && (
            <div style={{ marginTop: 8, fontSize: 12 }}>{value[i].name}</div>
          )}
        </div>
      ))}
    </div>
  )
}


