import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { City, Country, State } from "country-state-city";
import React, { useEffect, useState } from "react";

export interface AddressData {
  country: string;
  state: string;
  city: string;
  pincode: string;
  addressLine1: string;
  addressLine2: string;
}

export interface AddressErrors {
  [key: string]: string;
}

interface AddressFormProps {
  addressData: AddressData;
  errors: AddressErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  title?: string;
  namePrefix?: string;
  onSelectChange?: (field: string, value: string) => void;
}

const AddressForm: React.FC<AddressFormProps> = ({
  addressData,
  errors,
  onChange,
  title = "Address",
  namePrefix = "",
  onSelectChange = () => {},
}) => {
  const [countries, setCountries] = useState<
    { name: string; isoCode: string }[]
  >([]);
  const [states, setStates] = useState<{ name: string; isoCode: string }[]>([]);
  const [cities, setCities] = useState<{ name: string }[]>([]);

  // Initialize countries on mount
  useEffect(() => {
    const allCountries = Country.getAllCountries().map((c: any) => ({
      name: c.name,
      isoCode: c.isoCode,
    }));
    setCountries(allCountries);
  }, []);

  // Update states when country changes
  useEffect(() => {
    if (addressData.country) {
      const country = countries.find((c) => c.name === addressData.country);
      const allStates = country
        ? State.getStatesOfCountry(country.isoCode).map((s: any) => ({
            name: s.name,
            isoCode: s.isoCode,
          }))
        : [];
      setStates(allStates);
    } else {
      setStates([]);
      setCities([]);
    }
  }, [addressData.country, countries]);

  // Update cities when state changes
  useEffect(() => {
    if (addressData.state && addressData.country) {
      const country = countries.find((c) => c.name === addressData.country);
      const state = states.find((s) => s.name === addressData.state);
      const allCities =
        country && state
          ? City.getCitiesOfState(country.isoCode, state.isoCode).map(
              (c: any) => ({ name: c.name })
            )
          : [];
      setCities(allCities);
    } else {
      setCities([]);
    }
  }, [addressData.state, addressData.country, states, countries]);

  const handleCountryChange = (value: string) => {
    onSelectChange("country", value);
    // Clear dependent fields
    onSelectChange("state", "");
    onSelectChange("city", "");
  };

  const handleStateChange = (value: string) => {
    onSelectChange("state", value);
    // Clear dependent field
    onSelectChange("city", "");
  };

  const handleCityChange = (value: string) => {
    onSelectChange("city", value);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground border-b border-gray-200 pb-2">
        {title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Country */}
        <div className="col-span-1 md:col-span-3">
          <Label
            htmlFor={`${namePrefix}country`}
            className="text-sm font-medium"
          >
            Country
          </Label>
          <Select
            value={addressData.country}
            onValueChange={handleCountryChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((c) => (
                <SelectItem key={c.isoCode} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.country && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.country}
            </span>
          )}
        </div>

        {/* State */}
        <div className="col-span-1 md:col-span-3">
          <Label htmlFor={`${namePrefix}state`} className="text-sm font-medium">
            State
          </Label>
          <Select
            value={addressData.state}
            onValueChange={handleStateChange}
            disabled={!addressData.country}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select State" />
            </SelectTrigger>
            <SelectContent>
              {states.map((s) => (
                <SelectItem key={s.isoCode} value={s.name}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.state && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.state}
            </span>
          )}
        </div>

        {/* City */}
        <div className="col-span-1 md:col-span-4">
          <Label htmlFor={`${namePrefix}city`} className="text-sm font-medium">
            City
          </Label>
          <Select
            value={addressData.city}
            onValueChange={handleCityChange}
            disabled={!addressData.state}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c, idx) => (
                <SelectItem key={idx} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.city && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.city}
            </span>
          )}
        </div>

        {/* Pincode */}
        <div className="col-span-1 md:col-span-2">
          <Label
            htmlFor={`${namePrefix}pincode`}
            className="text-sm font-medium"
          >
            Pincode
          </Label>
          <Input
            id={`${namePrefix}pincode`}
            name={`${namePrefix}pincode`}
            value={addressData.pincode}
            onChange={onChange}
            placeholder="Pincode"
            className={`mt-1 ${errors.pincode ? "border-red-500" : ""}`}
          />
          {errors.pincode && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.pincode}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <Label
            htmlFor={`${namePrefix}addressLine1`}
            className="text-sm font-medium"
          >
            Address Line 1
          </Label>
          <Input
            id={`${namePrefix}addressLine1`}
            name={`${namePrefix}addressLine1`}
            value={addressData.addressLine1}
            onChange={onChange}
            placeholder="Enter address line 1"
            className={`mt-1 ${errors.addressLine1 ? "border-red-500" : ""}`}
          />
          {errors.addressLine1 && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.addressLine1}
            </span>
          )}
        </div>

        <div className="md:col-span-6">
          <Label
            htmlFor={`${namePrefix}addressLine2`}
            className="text-sm font-medium"
          >
            Address Line 2
          </Label>
          <Input
            id={`${namePrefix}addressLine2`}
            name={`${namePrefix}addressLine2`}
            value={addressData.addressLine2}
            onChange={onChange}
            placeholder="Enter address line 2"
            className={`mt-1 ${errors.addressLine2 ? "border-red-500" : ""}`}
          />
          {errors.addressLine2 && (
            <span className="text-red-500 text-sm mt-1 block">
              {errors.addressLine2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddressForm;
