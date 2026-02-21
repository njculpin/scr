export default function Dropdown(props) {
  return (
    <div>
      <label
        htmlFor="option"
        className="block text-sm font-medium text-gray-700"
      >
        {props.label}
      </label>
      <select
        id="option"
        name="option"
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
      >
        {props.options.map(function (option) {
          return (
            <option key={option.id}>
              <p>{option.sku}</p>
            </option>
          )
        })}
        ;
      </select>
    </div>
  )
}
