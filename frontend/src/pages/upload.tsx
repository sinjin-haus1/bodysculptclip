import { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  LinearProgress,
  Alert,
  IconButton,
  Stack,
  Chip,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import axios from 'axios';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00D9FF' },
    secondary: { main: '#FF6B9D' },
    background: {
      default: '#0a0a0f',
      paper: '#121218',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
  },
});

interface UploadedResult {
  _id: string;
  url: string;
  publicId: string;
  transformationId?: string;
  imageType: string;
  vendorId?: string;
  createdAt: string;
}

interface ImagePreview {
  file: File | null;
  preview: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
  result?: UploadedResult;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export default function UploadPage() {
  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const [beforeImage, setBeforeImage] = useState<ImagePreview>({
    file: null,
    preview: '',
    status: 'pending',
  });
  const [afterImage, setAfterImage] = useState<ImagePreview>({
    file: null,
    preview: '',
    status: 'pending',
  });
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [vendorId] = useState('demo-vendor');

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'before' | 'after',
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const preview = ev.target?.result as string;
      if (type === 'before') {
        setBeforeImage({ file, preview, status: 'pending' });
      } else {
        setAfterImage({ file, preview, status: 'pending' });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent, type: 'before' | 'after') => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const preview = ev.target?.result as string;
      if (type === 'before') {
        setBeforeImage({ file, preview, status: 'pending' });
      } else {
        setAfterImage({ file, preview, status: 'pending' });
      }
    };
    reader.readAsDataURL(file);
  };

  const uploadFile = async (
    file: File,
    imageType: 'BEFORE' | 'AFTER',
  ): Promise<UploadedResult> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('imageType', imageType);
    formData.append('vendorId', vendorId);

    const response = await axios.post<UploadedResult>(
      `${API_URL}/images/upload`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percent = progressEvent.total
            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
            : 0;
          setUploadProgress(percent);
        },
      },
    );

    return response.data;
  };

  const handleUpload = async () => {
    if (!beforeImage.file && !afterImage.file) return;

    setUploadError(null);
    setUploadSuccess(false);
    setUploadProgress(0);

    // Upload before image
    if (beforeImage.file) {
      setBeforeImage((prev) => ({ ...prev, status: 'uploading' }));
      try {
        const result = await uploadFile(beforeImage.file, 'BEFORE');
        setBeforeImage((prev) => ({
          ...prev,
          status: 'success',
          result,
        }));
      } catch (err: any) {
        const msg = err.response?.data?.message || err.message || 'Upload failed';
        setBeforeImage((prev) => ({ ...prev, status: 'error', error: msg }));
        setUploadError(msg);
        return;
      }
    }

    // Upload after image
    if (afterImage.file) {
      setAfterImage((prev) => ({ ...prev, status: 'uploading' }));
      try {
        const result = await uploadFile(afterImage.file, 'AFTER');
        setAfterImage((prev) => ({
          ...prev,
          status: 'success',
          result,
        }));
      } catch (err: any) {
        const msg = err.response?.data?.message || err.message || 'Upload failed';
        setAfterImage((prev) => ({ ...prev, status: 'error', error: msg }));
        setUploadError(msg);
        return;
      }
    }

    setUploadSuccess(true);
    setUploadProgress(100);
  };

  const clearImage = (type: 'before' | 'after') => {
    if (type === 'before') {
      setBeforeImage({ file: null, preview: '', status: 'pending' });
      if (beforeInputRef.current) beforeInputRef.current.value = '';
    } else {
      setAfterImage({ file: null, preview: '', status: 'pending' });
      if (afterInputRef.current) afterInputRef.current.value = '';
    }
  };

  const ImageUploadCard = ({
    type,
    image,
    inputRef,
    label,
    chipColor,
  }: {
    type: 'before' | 'after';
    image: ImagePreview;
    inputRef: React.RefObject<HTMLInputElement>;
    label: string;
    chipColor: 'primary' | 'secondary';
  }) => (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        background: 'linear-gradient(145deg, #121218, #1a1a24)',
        border: '1px solid',
        borderColor: 'divider',
        minHeight: 340,
        display: 'flex',
        flexDirection: 'column',
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => handleDrop(e, type)}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6" fontWeight={600}>
          {label}
        </Typography>
        <Chip
          label={type.toUpperCase()}
          color={chipColor}
          size="small"
          sx={{ fontWeight: 700 }}
        />
      </Stack>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleFileSelect(e, type)}
      />

      {image.preview ? (
        <Box sx={{ position: 'relative', flex: 1 }}>
          <Box
            component="img"
            src={image.preview}
            alt={label}
            sx={{
              width: '100%',
              height: 220,
              objectFit: 'cover',
              borderRadius: 2,
              border: '2px solid',
              borderColor:
                image.status === 'success'
                  ? 'success.main'
                  : image.status === 'error'
                  ? 'error.main'
                  : 'divider',
            }}
          />
          <IconButton
            onClick={() => clearImage(type)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              bgcolor: 'rgba(0,0,0,0.6)',
              '&:hover': { bgcolor: 'error.main' },
            }}
          >
            <DeleteIcon sx={{ color: 'white', fontSize: 18 }} />
          </IconButton>

          {image.status === 'uploading' && (
            <LinearProgress
              variant="determinate"
              value={uploadProgress}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          )}

          {image.status === 'success' && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                mt: 1,
                color: 'success.main',
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption" color="success.main">
                Uploaded successfully
              </Typography>
            </Box>
          )}

          {image.status === 'error' && (
            <Alert severity="error" sx={{ mt: 1 }} onClose={() => clearImage(type)}>
              {image.error}
            </Alert>
          )}
        </Box>
      ) : (
        <Box
          onClick={() => inputRef.current?.click()}
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px dashed',
            borderColor: 'divider',
            borderRadius: 2,
            cursor: 'pointer',
            transition: 'all 0.2s',
            '&:hover': {
              borderColor: 'primary.main',
              bgcolor: 'rgba(0,217,255,0.04)',
            },
            minHeight: 220,
            gap: 1,
          }}
        >
          <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary" textAlign="center">
            Click or drag & drop to upload
          </Typography>
          <Typography variant="caption" color="text.disabled">
            JPG, PNG, WebP, GIF · Max 10MB
          </Typography>
        </Box>
      )}
    </Paper>
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 100%)',
          py: 5,
          px: { xs: 2, md: 6 },
        }}
      >
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              background: 'linear-gradient(135deg, #00D9FF, #FF6B9D)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Upload Before/After Photos
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={5}>
            Upload before and after transformation photos for BodySculptClip
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} mb={4}>
            <Box sx={{ flex: 1 }}>
              <ImageUploadCard
                type="before"
                image={beforeImage}
                inputRef={beforeInputRef as any}
                label="Before Photo"
                chipColor="primary"
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <ImageUploadCard
                type="after"
                image={afterImage}
                inputRef={afterInputRef as any}
                label="After Photo"
                chipColor="secondary"
              />
            </Box>
          </Stack>

          {uploadError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {uploadError}
            </Alert>
          )}

          {uploadSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Both images uploaded successfully! You can now create a video.
            </Alert>
          )}

          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleUpload}
            disabled={
              beforeImage.status === 'uploading' ||
              afterImage.status === 'uploading' ||
              (!beforeImage.file && !afterImage.file)
            }
            sx={{
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 700,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #00D9FF, #00a8cc)',
              '&:hover': {
                background: 'linear-gradient(135deg, #00a8cc, #00D9FF)',
              },
            }}
          >
            {beforeImage.status === 'uploading' || afterImage.status === 'uploading'
              ? `Uploading... ${uploadProgress}%`
              : 'Upload Images'}
          </Button>

          {(beforeImage.result || afterImage.result) && (
            <Paper sx={{ mt: 4, p: 3, borderRadius: 2 }}>
              <Typography variant="h6" mb={2}>
                Uploaded Image Details
              </Typography>
              <Stack spacing={2}>
                {beforeImage.result && (
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Before Image
                    </Typography>
                    <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                      URL: {beforeImage.result.url}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Public ID: {beforeImage.result.publicId}
                    </Typography>
                  </Box>
                )}
                {afterImage.result && (
                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      After Image
                    </Typography>
                    <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                      URL: {afterImage.result.url}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Public ID: {afterImage.result.publicId}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
