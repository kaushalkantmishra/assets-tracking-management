'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import {
  MdKeyboardArrowRight,
  MdSort,
  MdSearch,
  MdFirstPage,
  MdLastPage,
  MdNavigateBefore,
  MdNavigateNext,
} from 'react-icons/md';
import { useLocation } from 'react-router-dom';
import { CSVLink } from 'react-csv';
import { toast } from 'react-hot-toast';
import AxiosInterceptors from '@/components/common/AxiosInterceptors';
import ApiHeader from '@/components/api/ApiHeader2';
import ProjectApiList from '@/components/api/ProjectApiList';
import { indianAmount } from '@/components/common/PowerupFunctions';
import ExportToExcel from '@/Components/Common/ExcelDowload/ExportToExcel';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import ThemeStyle from '@/Components/Common/ThemeStyle';
import { jsPDF } from 'jspdf';
import { AiFillEdit } from 'react-icons/ai';
import { IoEyeSharp } from 'react-icons/io5';
// import 'jspdf-autotable';

const AdvancedSchemeList = () => {
  const location = useLocation();
  const { inputStyle, labelStyle } = ThemeStyle();

  const { api_postSchemeInfo, api_getUlbs, api_getAllSchemeInfo } =
    ProjectApiList();
  const [schemeData, setSchemeData] = useState([]);
  const [allSchemeData, setAllSchemeData] = useState([]);
  const [schemeList, setSchemeList] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'ascending',
  });
  const [filterText, setFilterText] = useState('');
  const [currentPage, setCurrentPage] = useState(
    location.state?.currentPage || 1
  );
  const [itemsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [yearData, setYearData] = useState('');
  const [ulbData, setulbData] = useState([]);
  const [formData, setFormData] = useState(location.state?.formData || {});

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setFormData(data);
  };

  const getUlb = () => {
    AxiosInterceptors.get(`${api_getUlbs}`, ApiHeader())
      .then(function (response) {
        setulbData(response?.data?.data);
      })
      .catch(function (error) {
        toast.error('Something went wrong');
      });
  };

  const getSchemeInfo = useCallback(async () => {
    setLoading(true);
    try {
      const response = await AxiosInterceptors.get(
        `${api_postSchemeInfo}?scheme_id=${
          formData?.scheme_id || ''
        }&scheme_name=${formData?.scheme_name || ''}&ulb=${
          formData?.ulb || ''
        }&page=${currentPage}&limit=${itemsPerPage}`,
        ApiHeader()
      );
      setSchemeData(response?.data?.data);
      setSchemeList(response?.data?.pagination);
    } catch (error) {
      console.error('Error fetching scheme info:', error);
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  }, [api_postSchemeInfo, formData, currentPage, itemsPerPage, yearData]);

  const getAllSchemeInfo = useCallback(async () => {
    try {
      const response = await AxiosInterceptors.get(
        `${api_getAllSchemeInfo}`,
        ApiHeader()
      );
      setAllSchemeData(response?.data?.data);
    } catch (error) {
      console.error('Error fetching all scheme info:', error);
      toast.error('Failed to fetch all scheme data');
    }
  }, [api_getAllSchemeInfo]);

  useEffect(() => {
    getSchemeInfo();
    getAllSchemeInfo();
  }, [getSchemeInfo, getAllSchemeInfo]);

  useEffect(() => {
    getUlb();
  }, []);

  const requestSort = useCallback((key) => {
    setSortConfig((prevConfig) => {
      if (prevConfig.key === key && prevConfig.direction === 'ascending') {
        return { key, direction: 'descending' };
      }
      return { key, direction: 'ascending' };
    });
  }, []);

  const sortedData = useMemo(() => {
    let sortableItems = [...schemeData];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [schemeData, sortConfig]);

  const filteredData = useMemo(() => {
    if (!schemeData) return [];
    let filtered = schemeData.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(filterText.toLowerCase())
      )
    );

    if (yearData) {
      filtered = filtered.filter((item) => item.financial_year === yearData);
    }

    return filtered;
  }, [schemeData, filterText, yearData]);

  const currentItems = filteredData.length ? filteredData : schemeData;

  const paginate = useCallback((pageNumber) => setCurrentPage(pageNumber), []);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, []);

  useEffect(() => {
    setFilterText(""); // Reset filters on page change
    getSchemeInfo();
  }, [formData?.scheme_id, formData?.scheme_name, formData?.ulb, currentPage, yearData]);

  const printAdvancedPDF = useCallback(async () => {
    setLoading(true);
    try {
      const response = await AxiosInterceptors.get(
        `${api_getAllSchemeInfo}?scheme_id=${
          formData?.scheme_id || ''
        }&scheme_name=${formData?.scheme_name || ''}&ulb=${
          formData?.ulb || ''
        }&financial_year=${yearData || ''}`,
        ApiHeader()
      );
      const filteredData = response?.data?.data;

      const doc = new jsPDF();
      doc.setFontSize(18);
      doc.text('Filtered Suda Scheme List', 14, 22);
      doc.setFontSize(11);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

      const columns = [
        'Scheme Id',
        'ULB',
        'City Type',
        'Grant Type',
        'Sector',
        'Project Cost',
        'Scheme Name',
        'Date Of HLMC Approval',
        'Financial Year',
      ];

      const rows = filteredData.map((item) => [
        item.scheme_id,
        item.ulb,
        item.city_type,
        item.grant_type,
        item.sector,
        `RS. ${item.project_cost || '0.00'}`,
        item.scheme_name,
        formatDate(item.date_of_approval),
        item.financial_year,
      ]);

      doc.autoTable({
        head: [columns],
        body: rows,
        startY: 40,
        styles: { fontSize: 8, cellPadding: 2 },
        columnStyles: { 6: { cellWidth: 40 } },
        didDrawPage: (data) => {
          doc.setFontSize(8);
          doc.text(
            `Page ${data.pageNumber}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        },
      });

      doc.save('filtered-scheme-list.pdf');
    } catch (error) {
      console.error('Error generating filtered PDF:', error);
      toast.error('Failed to generate PDF');
    } finally {
      setLoading(false);
    }
  }, [api_postSchemeInfo, formData, yearData, formatDate]);

  const renderTableHeader = useCallback(() => {
    const headers = [
      'Scheme Id',
      'ULB',
      'City Type',
      'Grant Type',
      'Sector',
      'Project Cost',
      'Scheme Name',
      'Date Of HLMC Approval',
      'Financial Year',
      'Actions',
    ];
    return headers.map((header) => (
      <th
        key={header}
        className="px-4 py-2 text-left text-xs font-semibold text-gray-900 uppercase cursor-pointer border border-gray-600"
        onClick={() => requestSort(header.toLowerCase().replace(/ /g, '_'))}
      >
        {header}
        {sortConfig.key === header.toLowerCase().replace(/ /g, '_') && (
          <MdSort className="inline ml-1" />
        )}
      </th>
    ));
  }, [sortConfig.key, requestSort]);

  const renderTableBody = useCallback(() => {
    if (filteredData.length === 0) {
      return (
        <tr>
          <td colSpan="9" className="text-center py-4">
            No data found
          </td>
        </tr>
      );
    }
    return currentItems.map((item, index) => (
      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.scheme_id}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.ulb}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.city_type}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.grant_type}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.sector}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {indianAmount(item.project_cost)}
        </td>
        <td className="px-4 py-2 whitespace-normal text-sm border border-gray-300 text-gray-700 max-w-xs">
          {item.scheme_name}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {formatDate(item.date_of_approval)}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-700">
          {item.financial_year}
        </td>
        <td className="px-4 py-2 whitespace-nowrap text-sm border border-gray-300 text-gray-500">
          <div className="flex space-x-3">
            <div
              className="text-xl hover:text-blue-500 cursor-pointer"
              onClick={() =>
                navigate('/su-scheme-form/edit', {
                  state: {
                    currentPage: schemeList?.currentPage,
                    scheme_id: item.scheme_id,
                  },
                })
              }
            >
              <AiFillEdit />
            </div>
            <div
              className="text-xl hover:text-blue-500 cursor-pointer"
              onClick={() =>
                navigate('/su-scheme-form/view', {
                  state: {
                    currentPage: schemeList?.currentPage,
                    scheme_id: item.scheme_id,
                  },
                })
              }
            >
              <IoEyeSharp />
            </div>
          </div>
        </td>
      </tr>
    ));
  }, [currentItems, formatDate]);

  const exportData = useMemo(() => {
    return allSchemeData.map((item) => ({
      'Scheme Id': item.scheme_id,
      ULB: item.ulb,
      'City Type': item.city_type,
      'Grant Type': item.grant_type,
      Sector: item.sector,
      'Project Cost': indianAmount(item.project_cost),
      'Scheme Name': item.scheme_name,
      'Date Of HLMC Approval': formatDate(item.date_of_approval),
      'Financial Year': item.financial_year,
    }));
  }, [allSchemeData, formatDate]);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 flex justify-between items-center p-4 border shadow rounded-md">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          <div className="flex justify-between items-end">
            <div className="flex gap-5">
              <div className="flex flex-col">
                <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                  ULB
                  <span className="text-sm text-red-500">*</span>
                </label>
                <select
                  className="border border-gray-400 p-2 rounded h-11 w-48"
                  {...register('ulb')}
                >
                  <option value="">Select</option>
                  <option value="">All Ulb</option>
                  {ulbData?.map((data, index) => (
                    <option key={index} value={data?.ulb_name}>
                      {data?.ulb_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                  Scheme Id
                </label>
                <input
                  className="border border-gray-400 p-2 rounded w-48"
                  type="text"
                  {...register('scheme_id')}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm text-gray-1000 opacity-80 inline-block mb-2">
                  Scheme Name
                </label>
                <input
                  className="border border-gray-400 p-2 rounded w-48"
                  type="text"
                  {...register('scheme_name')}
                />
              </div>
            </div>

            <div className="p-1 ml-10">
              <button
                className="bg-primary hover:bg-[#302888] text-white px-8 py-2 rounded"
                type="submit"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="mb-6 flex justify-between items-center p-4 bg-[#00B050] text-white rounded-md">
        <div>
          <h2 className="text-2xl font-bold">Scheme List</h2>
          <p className="text-sm flex items-center">
            E-Governance <MdKeyboardArrowRight className="text-xl" /> Department
            Scheme List
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={printAdvancedPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded text-sm font-medium transition duration-150 ease-in-out"
          >
            Generate PDF
          </button>
          <CSVLink
            data={exportData}
            filename={'scheme_data.csv'}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded text-sm font-medium transition duration-150 ease-in-out"
            target="_blank"
          >
            Export CSV
          </CSVLink>
          <ExportToExcel data={exportData} />
        </div>
      </div>

      <div className="mb-6 flex justify-between items-center bg-[#00B050] rounded-md">
        <div className="flex items-center space-x-4 p-4 text-white">
          <div>
            <span className="text-base">Schemes -</span>
            <p className="font-bold">{schemeList?.totalResult || 0}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 p-4">
          <div className="relative">
            <select
              className="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline"
              value={yearData}
              onChange={(e) => setYearData(e.target.value)}
            >
              <option value="">All Financial Years</option>
              <option value="2025-2026">2025 - 2026</option>
              <option value="2024-2025">2024 - 2025</option>
              <option value="2023-2024">2023 - 2024</option>
              <option value="2022-2023">2022 - 2023</option>
              <option value="2021-2022">2021 - 2022</option>
              <option value="2020-2021">2020 - 2021</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          <div className="relative">
            <input
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Search..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center px-2">
              <MdSearch className="text-gray-500" />
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-4">Loading...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead className="bg-gray-100">
              <tr>{renderTableHeader()}</tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-300">
              {renderTableBody()}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-6 flex justify-between items-center">
        <div>
          Showing {(schemeList?.currentPage - 1) * itemsPerPage + 1} to{' '}
          {Math.min(
            schemeList?.currentPage * itemsPerPage,
            schemeList?.totalResult || 0
          )}{' '}
          of {schemeList?.totalResult || 0} entries
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={schemeList?.currentPage === 1}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l disabled:opacity-50"
          >
            <MdFirstPage />
          </button>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={schemeList?.currentPage === 1}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 disabled:opacity-50"
          >
            <MdNavigateBefore />
          </button>
          <span className="px-4 py-2 border">
            {schemeList?.currentPage || 1}
          </span>
          <button
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(prev + 1, schemeList?.totalPage || 1)
              )
            }
            disabled={schemeList?.currentPage >= (schemeList?.totalPage || 1)}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 disabled:opacity-50"
          >
            <MdNavigateNext />
          </button>
          <button
            onClick={() => setCurrentPage(schemeList?.totalPage || 1)}
            disabled={schemeList?.currentPage >= (schemeList?.totalPage || 1)}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r disabled:opacity-50"
          >
            <MdLastPage />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSchemeList;
