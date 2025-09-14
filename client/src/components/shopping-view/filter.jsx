import { filterOptions } from "@/config/index.js";
import { Checkbox } from "@radix-ui/react-checkbox";
import { Label } from "@radix-ui/react-label";
import React, { Fragment } from "react";

const ProductFilter = ({ filters, handleFilter }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-extrabold text-gray-800 dark:text-white">Filters</h2>
      </div>

      <div className="p-4 space-y-6">
        {Object.keys(filterOptions).map((keyItem) => (
          <Fragment key={keyItem}>
            <div>
              <h3 className="text-base font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                {keyItem}
              </h3>

              <div className="grid gap-2 mt-2">
                {filterOptions[keyItem].map((option) => (
                  <Label
                    key={option.id}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <Checkbox
                      checked={
                        !!(
                          filters &&
                          filters[keyItem] &&
                          filters[keyItem].includes(option.id)
                        )
                      }
                      onCheckedChange={() => handleFilter(keyItem, option.id)}
                      className="w-4 h-4 border border-gray-400 dark:border-gray-600 rounded-sm data-[state=checked]:bg-indigo-600 data- flex items-center justify-center"
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </Checkbox>
                    {option.label}
                  </Label>
                ))}
              </div>
            </div>

            <hr className="my-4 border-gray-300 dark:border-gray-700" />
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProductFilter;
