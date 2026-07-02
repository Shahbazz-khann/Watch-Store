import Select from "react-select";
import { Controller } from "react-hook-form";

const selectStyles = {
  default: {},
  header: {
    container: (base) => ({
      ...base,
      minWidth: "70px",
    }),
    control: (base) => ({
      ...base,
      minHeight: "24px",
      height: "24px",
      backgroundColor: "transparent",
      border: "none",
      boxShadow: "none",
      cursor: "pointer",
    }),
    valueContainer: (base) => ({
      ...base,
      height: "24px",
      padding: "0",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#ffffff",
      fontSize: "12px",
      margin: "0",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#ffffff",
      fontSize: "12px",
      margin: "0",
    }),
    input: (base) => ({
      ...base,
      color: "#ffffff",
      margin: "0",
      padding: "0",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      height: "24px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#ffffff",
      padding: "0 0 0 4px",
      "&:hover": {
        color: "#ffffff",
      },
    }),
    menu: (base) => ({
      ...base,
      marginTop: "6px",
      zIndex: 20,
    }),
    option: (base, state) => ({
      ...base,
      cursor: "pointer",
      fontSize: "12px",
      backgroundColor: state.isFocused ? "#f0fdf4" : "#ffffff",
      color: "#14532d",
      "&:active": {
        backgroundColor: "#dcfce7",
      },
    }),
  },
  categories :{
    container: (base) => ({
      ...base,
      width: "102px",
    }),
    control: (base) => ({
      ...base,
      minHeight: "24px",
      height: "24px",
      backgroundColor: "",
      border: "none",
      boxShadow: "none",
      cursor: "pointer",
    }),
    valueContainer: (base) => ({
      ...base,
      height: "24px",
      padding: "0",
    }),
    placeholder: (base) => ({
      ...base,
      color: "black",
      fontSize: "16px",
      margin: "0",
    }),
    singleValue: (base) => ({
      ...base,
      color: "black",
      fontSize: "12px",
      margin: "0",
    }),
    input: (base) => ({
      ...base,
      color: "black",
      margin: "0",
      padding: "0",
     
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      height: "24px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "black",
      padding: "0 0 0 4px",
      "&:hover": {
        color: "#black",
      },
    }),
    menu: (base) => ({
      ...base,
      marginTop: "6px",
      zIndex: 20,
    }),
    option: (base, state) => ({
      ...base,
      cursor: "pointer",
      fontSize: "12px",
      backgroundColor: state.isFocused ? "#f0fdf4" : "#ffffff",
      color: "#14532d",
      "&:active": {
        backgroundColor: "#dcfce7",
      },
    }),
  },

  dropdownSection: {
    container: (base) => ({
      ...base,
      width: "fit-content",
      minWidth: "126px",
    }),
    control: (base, state) => ({
      ...base,
      minHeight: "34px",
      height: "34px",
      backgroundColor: "#d1d5db",
      border: "none",
      borderRadius: "9999px",
      boxShadow: state.isFocused
        ? "0 0 0 2px rgba(17, 24, 39, 0.08)"
        : "0 4px 12px rgba(17, 24, 39, 0.08)",
      cursor: "pointer",
      padding: "0 8px 0 12px",
      "&:hover": {
        backgroundColor: "#eef0f2",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      height: "34px",
      padding: "0",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#2f3337",
      fontSize: "12px",
      fontWeight: "600",
      margin: "0",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#2f3337",
      fontSize: "12px",
      fontWeight: "600",
      margin: "0",
    }),
    input: (base) => ({
      ...base,
      color: "#2f3337",
      margin: "0",
      padding: "0",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      height: "34px",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#2f3337",
      padding: "0 0 0 6px",
      "&:hover": {
        color: "#111827",
      },
    }),
    menu: (base) => ({
      ...base,
      marginTop: "6px",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 12px 24px rgba(17, 24, 39, 0.12)",
      zIndex: 20,
    }),
    option: (base, state) => ({
      ...base,
      cursor: "pointer",
      fontSize: "12px",
      backgroundColor: state.isFocused ? "#f0fdf4" : "#ffffff",
      color: "#14532d",
      "&:active": {
        backgroundColor: "#dcfce7",
      },
    }),
  },
};

const SelectField = ({
  name,
  control,
  options = [],
  placeholder = "Select...",
  rules = {},
  isSearchable = true,
  isClearable = false,
  isDisabled = false,
  value,
  onChange,
  label,
  variant,

}) => {
  const selectedVariant = variant  ;
  const styles = selectStyles[selectedVariant] || selectStyles.default;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        const handleChange = (selectedOption) => {
          field.onChange(selectedOption);
          onChange?.(selectedOption);
        };

        return (
          <div >
            <Select
              {...field}
              label={label}
              options={options}
              placeholder={placeholder}
              isSearchable={isSearchable}
              isClearable={isClearable}
              isDisabled={isDisabled}
              onChange={handleChange}
              value={value ?? field.value}
              styles={styles}
            />

            {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
          </div>
        );
      }}
    />
  );
};

export default SelectField;
