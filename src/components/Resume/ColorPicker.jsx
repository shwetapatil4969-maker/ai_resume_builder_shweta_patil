const ColorPicker = ({ selectedColor, onSelect, colors }) => {
    return (
        <div className="flex justify-center items-center gap-4 bg-white/50 py-3 px-6 rounded-full backdrop-blur-sm shadow-sm w-fit mx-auto">
            {colors.map((c) => (
                <button
                    key={c.name}
                    onClick={() => onSelect(c.value)}
                    className={`w-8 h-8 rounded-full transition-all duration-200 border-2 border-white shadow-sm ${selectedColor === c.value ? 'scale-125 ring-2 ring-offset-2 ' + c.ring : 'hover:scale-110'}`}
                    style={{ backgroundColor: c.value }}
                    title={c.name}
                />
            ))}
        </div>
    );
};

export default ColorPicker;
