import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Keyboard,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ListRenderItemInfo,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Icon } from '@/components/Icon';
import { colors, fontFamilies, radius, spacing, typography } from '@/theme';

export type InputType =
  | 'text'
  | 'password'
  | 'select'
  | 'date'
  | 'currency'
  | 'textarea'
  | 'search';

export interface SelectOption {
  label: string;
  value: string;
}

interface CommonInputProps {
  label?: string;
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  containerStyle?: ViewStyle;
}

export interface SelectInputProps extends CommonInputProps {
  type: 'select';
  options: readonly SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
}

export interface DateInputProps extends CommonInputProps {
  type: 'date';
  value?: Date | null;
  onChange?: (date: Date) => void;
  minimumDate?: Date;
  maximumDate?: Date;
}

export interface TextLikeInputProps
  extends CommonInputProps,
    Omit<
      TextInputProps,
      'style' | 'editable' | 'multiline' | 'onChange' | 'placeholder'
    > {
  type?: 'text' | 'password' | 'currency' | 'textarea' | 'search';
  onPressRightIcon?: () => void;
}

export type InputProps =
  | SelectInputProps
  | DateInputProps
  | TextLikeInputProps;

const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

export function formatTanggalIndonesia(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = BULAN_ID[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

interface SelectOptionRowProps {
  item: SelectOption;
  selected: boolean;
  onSelect: (value: string) => void;
}

const SelectOptionRow = memo(function SelectOptionRow({
  item,
  selected,
  onSelect,
}: SelectOptionRowProps) {
  return (
    <Pressable
      accessibilityRole="menuitem"
      accessibilityState={{ selected }}
      onPress={() => onSelect(item.value)}
      style={({ pressed }) => [
        styles.optionRow,
        selected && styles.optionRowSelected,
        pressed && styles.optionRowPressed,
      ]}>
      <Text
        numberOfLines={2}
        style={[styles.optionText, selected && styles.optionTextSelected]}>
        {item.label}
      </Text>
      {selected ? (
        <Svg width={18} height={18} viewBox="0 0 24 24">
          <Path
            d="M5 13l4 4L19 7"
            stroke={colors.primary[600]}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      ) : null}
    </Pressable>
  );
});

const selectKeyExtractor = (item: SelectOption) => item.value;

function InputComponent(props: InputProps) {
  const { label, error, disabled = false, placeholder, containerStyle } = props;
  const type = props.type ?? 'text';

  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectOpen, setSelectOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [iosTempDate, setIosTempDate] = useState<Date>(() => new Date());

  const isSelect = type === 'select';
  const isDate = type === 'date';
  const isPicker = isSelect || isDate;
  const isTextarea = type === 'textarea';
  const isSearch = type === 'search';

  const selectProps = isSelect ? (props as SelectInputProps) : null;
  const dateProps = isDate ? (props as DateInputProps) : null;
  const textProps = !isPicker ? (props as TextLikeInputProps) : null;

  const handleFocus = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
      setFocused(true);
      textProps?.onFocus?.(e);
    },
    [textProps]
  );

  const handleBlur = useCallback(
    (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
      setFocused(false);
      textProps?.onBlur?.(e);
    },
    [textProps]
  );

  const togglePassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const closeSelect = useCallback(() => {
    setSelectOpen(false);
  }, []);

  const closeDate = useCallback(() => {
    setDateOpen(false);
  }, []);

  const handleOpenPicker = useCallback(() => {
    if (disabled) return;
    Keyboard.dismiss();
    if (isSelect) {
      setSelectOpen(true);
    } else if (isDate) {
      setIosTempDate(dateProps?.value ?? new Date());
      setDateOpen(true);
    }
  }, [disabled, isSelect, isDate, dateProps?.value]);

  const handleSelectOption = useCallback(
    (val: string) => {
      setSelectOpen(false);
      selectProps?.onChange?.(val);
    },
    [selectProps]
  );

  const handleAndroidDateChange = useCallback(
    (event: DateTimePickerEvent, selectedDate?: Date) => {
      setDateOpen(false);
      if (event.type === 'set' && selectedDate) {
        dateProps?.onChange?.(selectedDate);
      }
    },
    [dateProps]
  );

  const handleIosDateChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      if (selectedDate) {
        setIosTempDate(selectedDate);
      }
    },
    []
  );

  const handleIosDateDone = useCallback(() => {
    setDateOpen(false);
    dateProps?.onChange?.(iosTempDate);
  }, [dateProps, iosTempDate]);

  const renderSelectOption = useCallback(
    ({ item }: ListRenderItemInfo<SelectOption>) => (
      <SelectOptionRow
        item={item}
        selected={item.value === selectProps?.value}
        onSelect={handleSelectOption}
      />
    ),
    [selectProps?.value, handleSelectOption]
  );

  const displayPickerText = useMemo(() => {
    if (selectProps) {
      const found = selectProps.options.find(
        (opt) => opt.value === selectProps.value
      );
      return found?.label ?? selectProps.value ?? '';
    }
    if (dateProps) {
      return dateProps.value ? formatTanggalIndonesia(dateProps.value) : '';
    }
    return '';
  }, [selectProps, dateProps]);

  const borderColor = error
    ? colors.semantic.error
    : focused || selectOpen || dateOpen
      ? colors.primary[500]
      : colors.neutral.border;

  const backgroundColor = disabled
    ? colors.neutral.surfaceAlt
    : error
      ? colors.semantic.errorSoft
      : colors.neutral.surface;

  const labelColor = error
    ? colors.semantic.error
    : focused || selectOpen || dateOpen
      ? colors.primary[600]
      : colors.neutral.textPrimary;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      ) : null}

      <Pressable
        accessibilityRole={isPicker ? 'button' : undefined}
        accessibilityState={isPicker ? { disabled } : undefined}
        disabled={!isPicker || disabled}
        onPress={isPicker ? handleOpenPicker : undefined}
        style={[
          styles.field,
          isTextarea && styles.textareaField,
          isSearch && styles.searchField,
          { borderColor, backgroundColor },
        ]}>
        {isSearch && (
          <View style={styles.leftAdornment}>
            <Icon
              name="search"
              size={18}
              color={colors.neutral.textSecondary}
            />
          </View>
        )}

        {type === 'currency' && <Text style={styles.currencyPrefix}>Rp</Text>}

        {isPicker ? (
          <Text
            numberOfLines={1}
            style={[
              styles.pickerText,
              !displayPickerText && styles.placeholderText,
              disabled && styles.disabledText,
            ]}>
            {displayPickerText || placeholder || ''}
          </Text>
        ) : (
          <TextInput
            {...textProps}
            placeholder={placeholder}
            placeholderTextColor={colors.neutral.textSecondary}
            editable={!disabled}
            multiline={isTextarea}
            textAlignVertical={isTextarea ? 'top' : 'center'}
            secureTextEntry={type === 'password' && !showPassword}
            keyboardType={
              type === 'currency' ? 'numeric' : textProps?.keyboardType
            }
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              styles.input,
              isTextarea && styles.textareaInput,
              disabled && styles.disabledText,
            ]}
          />
        )}

        {type === 'password' && (
          <Pressable
            accessibilityLabel={
              showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'
            }
            accessibilityRole="button"
            disabled={disabled}
            onPress={togglePassword}
            style={styles.iconButton}>
            <Icon
              name={showPassword ? 'eyeOff' : 'eye'}
              size={20}
              color={colors.neutral.textSecondary}
            />
          </Pressable>
        )}

        {isSelect && (
          <View style={styles.iconBox}>
            <Icon
              name="chevronDown"
              size={20}
              color={colors.neutral.textSecondary}
            />
          </View>
        )}

        {isDate && (
          <View style={styles.iconBox}>
            <Icon
              name="calendar"
              size={20}
              color={colors.neutral.textSecondary}
            />
          </View>
        )}

        {isSearch && textProps?.onPressRightIcon && (
          <Pressable
            accessibilityLabel="Filter"
            accessibilityRole="button"
            onPress={textProps.onPressRightIcon}
            style={styles.iconButton}>
            <Icon
              name="filter"
              size={18}
              color={colors.neutral.textSecondary}
            />
          </Pressable>
        )}
      </Pressable>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Select Bottom Sheet Modal */}
      {selectProps ? (
        <Modal
          visible={selectOpen}
          transparent
          animationType="fade"
          statusBarTranslucent
          onRequestClose={closeSelect}>
          <View style={styles.modalRoot}>
            <Pressable
              accessibilityLabel="Tutup pilihan"
              style={styles.backdrop}
              onPress={closeSelect}
            />
            <View style={styles.sheet}>
              <View style={styles.sheetHandle} />
              <Text numberOfLines={1} style={styles.sheetTitle}>
                {label || 'Pilih Opsi'}
              </Text>
              <FlatList
                data={selectProps.options}
                keyExtractor={selectKeyExtractor}
                renderItem={renderSelectOption}
                style={styles.optionList}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              />
            </View>
          </View>
        </Modal>
      ) : null}

      {/* Android Native Date Dialog */}
      {dateProps && dateOpen && Platform.OS === 'android' ? (
        <DateTimePicker
          value={dateProps.value ?? new Date()}
          mode="date"
          display="default"
          minimumDate={dateProps.minimumDate}
          maximumDate={dateProps.maximumDate}
          onChange={handleAndroidDateChange}
        />
      ) : null}

      {/* iOS Date Bottom Sheet */}
      {dateProps && Platform.OS === 'ios' ? (
        <Modal
          visible={dateOpen}
          transparent
          animationType="fade"
          onRequestClose={closeDate}>
          <View style={styles.modalRoot}>
            <Pressable
              accessibilityLabel="Tutup pemilih tanggal"
              style={styles.backdrop}
              onPress={closeDate}
            />
            <View style={styles.sheet}>
              <View style={styles.sheetHandle} />
              <View style={styles.iosDateHeader}>
                <Pressable
                  accessibilityRole="button"
                  onPress={closeDate}
                  style={styles.sheetActionBtn}>
                  <Text style={styles.sheetCancelText}>Batal</Text>
                </Pressable>
                <Text numberOfLines={1} style={styles.iosDateTitle}>
                  {label || 'Pilih Tanggal'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={handleIosDateDone}
                  style={styles.sheetActionBtn}>
                  <Text style={styles.sheetDoneText}>Selesai</Text>
                </Pressable>
              </View>
              <DateTimePicker
                value={iosTempDate}
                mode="date"
                display="spinner"
                locale="id-ID"
                minimumDate={dateProps.minimumDate}
                maximumDate={dateProps.maximumDate}
                onChange={handleIosDateChange}
              />
            </View>
          </View>
        </Modal>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    ...typography.caption,
    fontFamily: fontFamilies.bodySemiBold,
    marginBottom: spacing[4],
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    borderRadius: radius.button,
    borderWidth: 1.25,
    paddingHorizontal: spacing[12],
  },
  searchField: {
    borderRadius: radius.chip,
    minHeight: 44,
  },
  textareaField: {
    minHeight: 96,
    alignItems: 'flex-start',
    paddingVertical: spacing[12],
  },
  leftAdornment: {
    marginRight: spacing[8],
  },
  currencyPrefix: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: 15,
    color: colors.primary[600],
    marginRight: spacing[8],
  },
  input: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 15,
    color: colors.neutral.textPrimary,
    paddingVertical: 0,
    minHeight: 44,
  },
  textareaInput: {
    minHeight: 72,
    lineHeight: 22,
  },
  pickerText: {
    flex: 1,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: 15,
    color: colors.neutral.textPrimary,
  },
  placeholderText: {
    color: colors.neutral.textSecondary,
  },
  disabledText: {
    color: colors.neutral.textSecondary,
  },
  iconButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing[8],
  },
  iconBox: {
    marginLeft: spacing[8],
  },
  errorText: {
    ...typography.caption,
    color: colors.semantic.error,
    marginTop: spacing[4],
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(43, 45, 66, 0.4)',
  },
  sheet: {
    backgroundColor: colors.neutral.surface,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    paddingTop: spacing[8],
    paddingBottom: spacing[24],
    paddingHorizontal: spacing[16],
    maxHeight: '65%',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: radius.chip,
    backgroundColor: colors.neutral.border,
    marginBottom: spacing[12],
  },
  sheetTitle: {
    ...typography.h2,
    marginBottom: spacing[12],
  },
  optionList: {
    flexGrow: 0,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[12],
    borderRadius: radius.button,
    marginBottom: spacing[4],
  },
  optionRowSelected: {
    backgroundColor: colors.primary[50],
  },
  optionRowPressed: {
    opacity: 0.8,
  },
  optionText: {
    ...typography.body,
    flex: 1,
    marginRight: spacing[8],
  },
  optionTextSelected: {
    fontFamily: fontFamilies.bodySemiBold,
    color: colors.primary[600],
  },
  iosDateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing[8],
  },
  iosDateTitle: {
    ...typography.bodySemiBold,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: spacing[8],
  },
  sheetActionBtn: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[8],
  },
  sheetCancelText: {
    ...typography.body,
    color: colors.neutral.textSecondary,
  },
  sheetDoneText: {
    ...typography.bodySemiBold,
    color: colors.primary[600],
  },
});

export const Input = memo(InputComponent);
