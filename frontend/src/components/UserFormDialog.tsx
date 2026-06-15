import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Avatar,
} from '@mui/material';
import { User, CreateUserRequest, UpdateUserRequest } from '../types/user';

interface UserFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateUserRequest | UpdateUserRequest) => Promise<boolean>;
  user?: User | null;
  loading?: boolean;
}

export default function UserFormDialog({
  open,
  onClose,
  onSubmit,
  user,
  loading = false,
}: UserFormDialogProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEdit = Boolean(user);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setAge(String(user.age));
      setEmail(user.email);
      setAvatarUrl(user.avatarUrl || '');
    } else {
      setName('');
      setAge('');
      setEmail('');
      setAvatarUrl('');
    }
    setErrors({});
  }, [user, open]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    const ageNum = parseInt(age, 10);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 150) {
      newErrors.age = 'Age must be a number between 1 and 150';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      newErrors.email = 'Valid email is required';
    }

    if (avatarUrl && !/^https?:\/\/.+/.test(avatarUrl)) {
      newErrors.avatarUrl = 'Must be a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    const data: CreateUserRequest = {
      name: name.trim(),
      age: parseInt(age, 10),
      email: email.trim(),
      ...(avatarUrl.trim() && { avatarUrl: avatarUrl.trim() }),
    };

    const success = await onSubmit(data);
    if (success) {
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{isEdit ? 'Edit User' : 'Create User'}</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2} mt={1}>
          {avatarUrl && !errors.avatarUrl && (
            <Box display="flex" justifyContent="center">
              <Avatar
                src={avatarUrl}
                sx={{ width: 80, height: 80 }}
                alt="Avatar preview"
              />
            </Box>
          )}
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={Boolean(errors.name)}
            helperText={errors.name}
            fullWidth
            required
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            error={Boolean(errors.age)}
            helperText={errors.age}
            fullWidth
            required
            inputProps={{ min: 1, max: 150 }}
          />
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={Boolean(errors.email)}
            helperText={errors.email}
            fullWidth
            required
          />
          <TextField
            label="Avatar URL"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            error={Boolean(errors.avatarUrl)}
            helperText={errors.avatarUrl || 'Optional'}
            fullWidth
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
        >
          {loading ? 'Saving...' : isEdit ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
