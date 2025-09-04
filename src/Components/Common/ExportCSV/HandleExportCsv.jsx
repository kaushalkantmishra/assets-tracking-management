export const handleExportCSV = async (page, searchQuery, filter) => {
    setIsLoadingCSV(true);
    try {
        const res = await axios({
            url: `${ASSETS.LIST.getcsvdata}page=${page}&search=${searchQuery}&filter=${filter}&id=${ulbID}&status=3`,
            method: "GET",
        });

        const dataToMap = res?.data?.data?.data;
        if (!dataToMap || !Array.isArray(dataToMap)) {
            throw new Error("No valid data available to export");
        }
        const csvData = dataToMap.map((row) => [
            row?.id,
            row?.type_of_assets,
            row?.assets_category_type,
            row?.type_of_land,
            row?.khata_no,
            row?.area
        ]);

        csvData.unshift(['ID', 'ASSET NAME', 'ASSET TYPE', 'LAND TYPE', 'KHATA NO.', 'AREA(SQFT)']);

        const csv = Papa.unparse(csvData);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', 'assets_data.csv');
        link.style.visibility = 'hidden';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Error exporting CSV:", error?.message);
    }
    finally {
        setIsLoadingCSV(false);
    }
};