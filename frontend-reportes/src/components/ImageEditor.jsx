import React, { useState, useRef, useEffect } from 'react';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import './styles/imageEditor.css';

const ImageEditor = ({ onImageSave, onCancel, originalFile }) => {
  const [crop, setCrop] = useState({
    unit: '%',
    width: 90,
    height: 60,
    x: 5,
    y: 20
  });
  
  const [completedCrop, setCompletedCrop] = useState(null);
  const [imageSrc, setImageSrc] = useState('');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (originalFile) {
      const reader = new FileReader();
      reader.addEventListener('load', () => setImageSrc(reader.result));
      reader.readAsDataURL(originalFile);
    }
  }, [originalFile]);

  // Generar canvas con los filtros aplicados
  const getCroppedImg = (image, crop) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!crop || !image) return;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    
    // Tamaño del canvas según el crop
    canvas.width = crop.width * scaleX;
    canvas.height = crop.height * scaleY;

    // Aplicar filtros
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`;
    
    // Aplicar rotación si existe
    if (rotation !== 0) {
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.translate(-canvas.width / 2, -canvas.height / 2);
    }

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width * scaleX,
      crop.height * scaleY
    );
  };

  // Convertir canvas a File
  const canvasToFile = (canvas, fileName) => {
    return new Promise(resolve => {
      canvas.toBlob(blob => {
        const file = new File([blob], fileName, { type: 'image/jpeg' });
        resolve(file);
      }, 'image/jpeg', 0.9);
    });
  };

  // Manejar guardado
  const handleSave = async () => {
    if (completedCrop && imgRef.current) {
      getCroppedImg(imgRef.current, completedCrop);
      
      // Esperar un momento para que se procese el canvas
      setTimeout(async () => {
        const editedFile = await canvasToFile(
          canvasRef.current, 
          originalFile.name || 'imagen_editada.jpg'
        );
        onImageSave(editedFile);
      }, 100);
    }
  };

  // Presets de filtros
  const presets = [
    { name: 'Normal', brightness: 100, contrast: 100, saturation: 100 },
    { name: 'Vintage', brightness: 110, contrast: 120, saturation: 80 },
    { name: 'Brillante', brightness: 120, contrast: 110, saturation: 120 },
    { name: 'B&N', brightness: 100, contrast: 120, saturation: 0 },
    { name: 'Suave', brightness: 105, contrast: 95, saturation: 90 }
  ];

  const applyPreset = (preset) => {
    setBrightness(preset.brightness);
    setContrast(preset.contrast);
    setSaturation(preset.saturation);
  };

  return (
    <div className="image-editor-overlay">
      <div className="image-editor-container">
        <div className="editor-header">
          <h3>✂️ Editar Imagen</h3>
          <button className="btn-close" onClick={onCancel}>✕</button>
        </div>

        <div className="editor-content">
          {/* Vista previa principal */}
          <div className="image-preview">
            {imageSrc && (
              <ReactCrop
                crop={crop}
                onChange={(newCrop) => setCrop(newCrop)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={16 / 9} // Relación de aspecto fija para consistencia
                minWidth={200}
                minHeight={112}
              >
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="Imagen a editar"
                  style={{
                    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                    transform: `scale(${zoom}) rotate(${rotation}deg)`,
                    maxWidth: '100%',
                    maxHeight: '400px'
                  }}
                />
              </ReactCrop>
            )}
          </div>

          {/* Controles de edición */}
          <div className="editor-controls">
            {/* Presets rápidos */}
            <div className="control-section">
              <h4>🎨 Filtros</h4>
              <div className="presets-grid">
                {presets.map((preset, i) => (
                  <button
                    key={i}
                    className="preset-btn"
                    onClick={() => applyPreset(preset)}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Controles manuales */}
            <div className="control-section">
              <h4>⚙️ Ajustes</h4>
              <div className="controls-grid">
                <div className="control-item">
                  <label>Brillo: {brightness}%</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={brightness}
                    onChange={(e) => setBrightness(e.target.value)}
                    className="slider"
                  />
                </div>
                
                <div className="control-item">
                  <label>Contraste: {contrast}%</label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={contrast}
                    onChange={(e) => setContrast(e.target.value)}
                    className="slider"
                  />
                </div>
                
                <div className="control-item">
                  <label>Saturación: {saturation}%</label>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={saturation}
                    onChange={(e) => setSaturation(e.target.value)}
                    className="slider"
                  />
                </div>
                
                <div className="control-item">
                  <label>Rotación: {rotation}°</label>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    value={rotation}
                    onChange={(e) => setRotation(e.target.value)}
                    className="slider"
                  />
                </div>

                <div className="control-item">
                  <label>Zoom: {zoom}x</label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={zoom}
                    onChange={(e) => setZoom(e.target.value)}
                    className="slider"
                  />
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="control-section">
              <div className="action-buttons">
                <button className="btn-reset" onClick={() => {
                  setBrightness(100);
                  setContrast(100);
                  setSaturation(100);
                  setRotation(0);
                  setZoom(1);
                  setCrop({ unit: '%', width: 90, height: 60, x: 5, y: 20 });
                }}>
                  🔄 Reset
                </button>
                
                <button className="btn-cancel" onClick={onCancel}>
                  ❌ Cancelar
                </button>
                
                <button className="btn-save" onClick={handleSave}>
                  ✅ Guardar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas oculto para procesar */}
        <canvas
          ref={canvasRef}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
};

export default ImageEditor;