jest.mock('../../services/photoStorage', () => ({
  photoExists: jest.fn().mockReturnValue(true),
}));
jest.mock('../../services/haptics', () => ({
  hapticWarning: jest.fn(),
  hapticSuccess: jest.fn(),
}));
jest.mock('../../services/maps', () => ({
  openInMaps: jest.fn(),
}));

import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import type { Task } from '../../types';
import TaskItem from '../TaskItem';
import SortMenu from '../SortMenu';
import FormActions from '../FormActions';
import PhotoPicker from '../PhotoPicker';
import LocationField from '../LocationField';
import PermissionNotice from '../PermissionNotice';

const task: Task = {
  id: '7',
  title: 'Comprar pan',
  description: 'Integral',
  createdAt: 1,
  photoUri: 'file:///foto.jpg',
  location: { latitude: -33.45, longitude: -70.66 },
};

describe('testIDs para pruebas E2E', () => {
  it('TaskItem expone ids por tarea y los del diálogo de eliminar', async () => {
    const { getByTestId } = await render(<TaskItem task={task} onEdit={jest.fn()} onDelete={jest.fn()} />);
    ['task-item-7', 'task-title-7', 'task-description-7', 'task-photo-7', 'task-location-7', 'task-edit-7', 'task-delete-7'].forEach(
      (id) => expect(getByTestId(id)).toBeTruthy(),
    );
    await fireEvent.press(getByTestId('task-delete-7'));
    expect(getByTestId('delete-cancel')).toBeTruthy();
    expect(getByTestId('delete-confirm')).toBeTruthy();
  });

  it('SortMenu expone un id por opción', async () => {
    const { getByTestId } = await render(
      <SortMenu visible selected="newest" onSelect={jest.fn()} onClose={jest.fn()} />,
    );
    ['newest', 'oldest', 'alphabetical'].forEach((v) => expect(getByTestId(`sort-option-${v}`)).toBeTruthy());
  });

  it('SortMenu aplica la opción pulsada y cierra el menú', async () => {
    const onSelect = jest.fn();
    const onClose = jest.fn();
    const { getByTestId } = await render(
      <SortMenu visible selected="newest" onSelect={onSelect} onClose={onClose} />,
    );
    await fireEvent.press(getByTestId('sort-option-oldest'));
    expect(onSelect).toHaveBeenCalledWith('oldest');
    expect(onClose).toHaveBeenCalled();
  });

  it('FormActions expone guardar y cancelar', async () => {
    const { getByTestId } = await render(<FormActions onCancel={jest.fn()} onSave={jest.fn()} />);
    expect(getByTestId('btn-save')).toBeTruthy();
    expect(getByTestId('btn-cancel')).toBeTruthy();
  });

  it('PhotoPicker expone botones, vista previa, error y aviso de permiso', async () => {
    const { getByTestId } = await render(
      <PhotoPicker
        photoUri="file:///foto.jpg"
        permissionStatus="denied"
        busy={false}
        hasError
        onTakePhoto={jest.fn()}
        onPickFromGallery={jest.fn()}
        onRemovePhoto={jest.fn()}
      />,
    );
    [
      'btn-take-photo',
      'btn-pick-gallery',
      'btn-remove-photo',
      'photo-preview',
      'error-photo',
      'permission-notice-camera',
      'permission-notice-camera-settings',
    ].forEach((id) => expect(getByTestId(id)).toBeTruthy());
  });

  it('LocationField expone agregar, aviso de permiso y error sin ubicación', async () => {
    const { getByTestId } = await render(
      <LocationField permissionStatus="blocked" error="locationTimeout" onAdd={jest.fn()} />,
    );
    ['btn-add-location', 'error-location', 'permission-notice-location', 'permission-notice-location-settings'].forEach(
      (id) => expect(getByTestId(id)).toBeTruthy(),
    );
  });

  it('LocationField con ubicación aplica el testID recibido y expone mapas y quitar', async () => {
    const { getByTestId } = await render(
      <LocationField location={task.location} testID="location-text" onRemove={jest.fn()} />,
    );
    ['location-text', 'btn-open-maps', 'btn-remove-location'].forEach((id) => expect(getByTestId(id)).toBeTruthy());
  });

  it('PermissionNotice sin testID no genera ids', async () => {
    const { queryByTestId } = await render(<PermissionNotice status="denied" message="msg" />);
    expect(queryByTestId('undefined-settings')).toBeNull();
  });
});
