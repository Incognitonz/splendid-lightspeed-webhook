// Debug Lab Webhook - netlify/functions/complete-lab-webhook.js
const { loadHolidaysFromGitHub } = require('../utils/load-holidays');

let publicHolidaysCache = null;

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    
    const labServiceProductIds = {
      fast: [
        'fa14a53e-b4b4-47c3-ac38-3acab27eb708',
        'ac904880-a3dc-4d9b-b72f-b3d707ca8087',
        'c98a1b8d-fba4-4043-b660-8cf63950862b',
        '0c6ce7b3-3332-47af-be2b-8338a2e4f471',
        '443fe2ba-0a95-4785-abb2-5d261e02b93c',
        '8490b06c-6853-41a4-8aa6-8fa825bda07f',
        '99d2b45c-eab7-4ccc-a573-7c119e33721b',
        '4212feab-0158-40a0-8904-d52111ffd866',
        '4be2cb1f-cb17-48c3-9e00-3a4d1e14bd84',
        '8ddab612-318a-4ddb-9a6a-7804ac3718a3',
        '1de1a92c-6532-424c-aca5-57c7ee95dd1b',
        '972bff7e-fb7f-41ec-aef6-72c9217fe73a',
        'c3d46c6b-d9e3-4acb-8f46-400143ee9565',
        '58e57bb4-8340-4be5-a7fc-4d31dafdc4c1',
        'ffeb3bea-fbc8-4572-b2bb-16e8071e2c81',
        '1387761f-7217-48d4-877c-2e80c675a2d8'
      ],
      '3day': [
        'c0777a83-de80-44fb-9467-50e8cc69fdf4',
        'b227aa0c-fe03-44b1-9ca5-fcf7a6a24568',
        'a6026032-d793-425c-9588-99b815f6eef3',
        'cc63f052-c67b-4820-bd37-6007303ee709',
        '22104144-106f-4f2c-b05c-e5508a5f0caa',
        '51181931-20c7-4f39-af22-c1ef62599504',
        'e0bd36de-e68a-4450-877c-357ada241218',
        '7e31a18a-85ea-43e4-bfbe-f2350f2496c5',
        'f7b997e4-3002-4dbd-bc5f-28b3362f1a48',
        '1589f465-084d-48d9-bed9-d3e9a3a9b6f2',
        'fa493c6c-278c-494d-94d7-6d0b929bd771',
        'f30e7d72-ad59-46c5-8646-51b848e63d10',
        '6b77cf7e-9195-46b7-9d78-031df3571c5a',
        '41904964-541d-4a15-9de5-7cfb12738ba5',
        '53daa8e5-5251-42ce-b545-121436883a84',
        '00e5ad83-f4e7-4059-a7ac-699782c70be3',
        'ff53b87d-a056-49b9-9edb-2f63ae3d43d8',
        'f34f4b8a-ae1c-4549-95af-ee727f6b4480',
        '7d170b05-2e7c-4610-bc11-c4b60b28bd0e',
        'd150f905-5f37-4ea8-9fcd-2335b40e4796',
        '0307bdbb-2947-45f2-9494-dbe429855043',
        '52b1d3b2-67a2-4d65-9ad2-4205552582c7',
        'cf4f34f0-30ab-490a-bf70-d232ba3cdcc7',
        'e2a725e2-2c27-4526-a2fa-e8781e9a7e97',
        '74778ddb-7711-4a81-85cb-3d79756a4e8f',
        '20b2de7e-15ff-4cfc-bc26-97fd307220d8',
        'af7f3c7b-3d38-46fc-ab3d-bc284d98907c',
        '53529d99-12b4-4b18-bdad-562e6f78112b',
        'f56d34a9-41b7-408f-9772-52e20cc73fdd',
        'b10b67f2-76f9-4d1e-9f96-bef3d2ddfbbc',
        '64039ff8-8b7a-4a37-96c0-46881c7653fc',
        '5b248713-9b74-4630-b745-e22cf2c3ce20'
      ],
      '1week': [
        'be7dbaad-f6e8-402b-87e2-a345b2eeba11',
        '2c531572-14ad-4f2b-8a62-5959b3919f2d',
        'f826b602-ac76-4987-816f-a27a1093c998',
        'e38c05b8-1bb0-45d4-897a-852074cee917',
        '16f36d27-3c2a-4238-a385-4f7818d0af4e',
        '2685ab32-0f69-4309-bf29-f5b6a2240073',
        'b604bd72-a01c-4d1b-af89-df2ffed949af',
        '1e678fe7-9deb-48bf-883a-4460fb40f556',
        'e50e9733-880d-48ff-8656-5c09cd5d3706',
        '88337635-3252-4e9d-bfca-79ed67ea344e',
        '2ff01a26-d296-4173-aefa-5c7651e29650',
        '82269edb-3e19-42c4-b192-c8d76e00e38f',
        '9c16722d-d29e-44bb-9ef1-700977da0d72',
        '2b912c91-0504-4563-a1fc-db1d6b30f9b0',
        '6fc43459-71db-4002-b6d9-6a3b8ce428a3',
        '6ec0389c-2bdf-4783-815c-bbb0ba46a655',
        '3594471e-b00c-4e24-8f8e-37f0db5b2384',
        '3e3cdf8a-94c0-4f44-af58-6fa179969509',
        'e3a4ed9b-a32c-444b-b16a-914213e43ce4',
        '6b57b42b-001c-4ab8-8ca2-a057cf802834',
        'f5bf100d-37cc-4ceb-ba57-51d652683bc1',
        'a279e47a-a7d0-4611-a14a-e9a3d1f7ecc8',
        '7a4541ab-c9a0-400e-9820-08cc23fabcd8',
        '41ac1032-b1a2-4d32-9929-1d3d4c99da1b',
        'd3816d93-d922-4e67-8dbc-5a97579e3291',
        '162cf9d6-2f6a-4438-b040-9f2714e5ca01',
        '6e3ec0f3-bd2e-4f8f-9d90-9b620a5c401d',
        'ec007898-a4dd-40a1-b3e1-28b113764969',
        '1e229d3a-38b2-4f45-b59c-c3fd2d5e04da',
        '60046651-41ce-4dfc-9f48-82529afb9483',
        '393f772c-e164-4aa7-9e1f-2e117f5b58cc',
        'f46867e7-2cd0-4559-acd7-68763bb8aca9',
        '068bb473-dde6-4c36-9fb9-7a1f45169bbb'
      ]
    };
    
    const bwFilmProductIds = [
      'be7dbaad-f6e8-402b-87e2-a345b2eeba11',
      '2c531572-14ad-4f2b-8a62-5959b3919f2d',
      'f826b602-ac76-4987-816f-a27a1093c998',
      'c0777a83-de80-44fb-9467-50e8cc69fdf4',
      'b227aa0c-fe03-44b1-9ca5-fcf7a6a24568',
      'a6026032-d793-425c-9588-99b815f6eef3',
      'e38c05b8-1bb0-45d4-897a-852074cee917',
      '16f36d27-3c2a-4238-a385-4f7818d0af4e',
      '2685ab32-0f69-4309-bf29-f5b6a2240073',
      'cc63f052-c67b-4820-bd37-6007303ee709',
      '22104144-106f-4f2c-b05c-e5508a5f0caa',
      '51181931-20c7-4f39-af22-c1ef62599504',
      'b604bd72-a01c-4d1b-af89-df2ffed949af',
      'e0bd36de-e68a-4450-877c-357ada241218',
      '1e678fe7-9deb-48bf-883a-4460fb40f556',
      '7e31a18a-85ea-43e4-bfbe-f2350f2496c5',
      '3594471e-b00c-4e24-8f8e-37f0db5b2384',
      '3e3cdf8a-94c0-4f44-af58-6fa179969509',
      'e3a4ed9b-a32c-444b-b16a-914213e43ce4',
      '6b57b42b-001c-4ab8-8ca2-a057cf802834',
      'ff53b87d-a056-49b9-9edb-2f63ae3d43d8',
      'f34f4b8a-ae1c-4549-95af-ee727f6b4480',
      '7d170b05-2e7c-4610-bc11-c4b60b28bd0e',
      'd150f905-5f37-4ea8-9fcd-2335b40e4796',
      'd3816d93-d922-4e67-8dbc-5a97579e3291',
      '162cf9d6-2f6a-4438-b040-9f2714e5ca01',
      '6e3ec0f3-bd2e-4f8f-9d90-9b620a5c401d',
      '74778ddb-7711-4a81-85cb-3d79756a4e8f',
      '20b2de7e-15ff-4cfc-bc26-97fd307220d8',
      'af7f3c7b-3d38-46fc-ab3d-bc284d98907c',
      'ec007898-a4dd-40a1-b3e1-28b113764969',
      '53529d99-12b4-4b18-bdad-562e6f78112b',
      '068bb473-dde6-4c36-9fb9-7a1f45169bbb'
    ];

    let debugLog = [];
    let holidayEncountered = null;

    const addDebug = (message) => {
      const timestamp = new Date().toISOString();
      debugLog.push(`[${timestamp}] ${message}`);
      console.log(`[${timestamp}] ${message}`);
    };

    const fetchPublicHolidays = async (year) => {
      if (publicHolidaysCache) {
        addDebug(`Using cached holidays from memory`);
        return publicHolidaysCache;
      }

      try {
        addDebug(`Loading holidays from GitHub`);
        const holidays = await loadHolidaysFromGitHub();
        
        if (!holidays || holidays.length === 0) {
          addDebug(`No holidays found in GitHub file`);
          return [];
        }

        addDebug(`GitHub file returned ${holidays.length} holidays`);
        
        // Debug: Log all holidays
        holidays.forEach(holiday => {
          const [day, month, yr] = holiday.ObservedDate.split('/');
          const isoDate = `${yr}-${month}-${day}`;
          addDebug(`  - ${isoDate}: ${holiday.HolidayName}`);
        });

        publicHolidaysCache = holidays;
        return holidays;
      } catch (error) {
        addDebug(`Error fetching holidays: ${error.message}`);
        return [];
      }
    };

    const isPublicHoliday = async (date) => {
      const year = date.getFullYear();
      const holidays = await fetchPublicHolidays(year);
      
      const dateString = date.toISOString().split('T')[0];
      addDebug(`Checking if ${dateString} (${date.toDateString()}) is a holiday`);
      
      const isHoliday = holidays.some(holiday => {
        const [day, month, yr] = holiday.ActualDate.split('/');
        const holidayIsoDate = `${yr}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        const match = holidayIsoDate === dateString;
        if (match) {
          addDebug(`  ✓ MATCH FOUND: ${holiday.HolidayName}`);
          holidayEncountered = holiday.HolidayName;
        }
        return match;
      });
      
      if (!isHoliday) {
        addDebug(`  ✗ Not a holiday`);
      }
      
      return isHoliday;
    };

    const isBusinessDay = async (timestamp) => {
      const date = new Date(timestamp);
      const dayOfWeek = date.getDay();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        addDebug(`  ${date.toDateString()} is a ${dayNames[dayOfWeek]} (weekend)`);
        return false;
      }
      
      const isHoliday = await isPublicHoliday(date);
      return !isHoliday;
    };

    const isOperatingDay = async (timestamp) => {
      const date = new Date(timestamp);
      const isHoliday = await isPublicHoliday(date);
      return !isHoliday;
    };

    const addBusinessDays = async (startDate, days) => {
      let date = new Date(startDate);
      let addedDays = 0;
      
      addDebug(`Adding ${days} business days from ${date.toDateString()}`);
      
      while (addedDays < days) {
        date.setDate(date.getDate() + 1);
        const isBusiness = await isBusinessDay(date.getTime());
        if (isBusiness) {
          addedDays++;
          addDebug(`  + Business day ${addedDays}: ${date.toDateString()}`);
        }
      }
      
      addDebug(`Final date after adding ${days} business days: ${date.toDateString()}`);
      return date;
    };

    const moveToNextOperatingDay = async (date) => {
      let adjustedDate = new Date(date);
      addDebug(`Moving ${adjustedDate.toDateString()} to next operating day (excluding holidays only)`);
      
      let iterations = 0;
      while (!(await isOperatingDay(adjustedDate.getTime()))) {
        adjustedDate.setDate(adjustedDate.getDate() + 1);
        iterations++;
        if (iterations > 100) {
          addDebug(`Safety break: too many iterations`);
          break;
        }
      }
      
      addDebug(`  → Final operating day: ${adjustedDate.toDateString()}`);
      return adjustedDate;
    };

    const moveToNextBusinessDay = async (date) => {
      let adjustedDate = new Date(date);
      addDebug(`Moving ${adjustedDate.toDateString()} to next business day (excluding weekends & holidays)`);
      
      let iterations = 0;
      while (!(await isBusinessDay(adjustedDate.getTime()))) {
        adjustedDate.setDate(adjustedDate.getDate() + 1);
        iterations++;
        if (iterations > 100) {
          addDebug(`Safety break: too many iterations`);
          break;
        }
      }
      
      addDebug(`  → Final business day: ${adjustedDate.toDateString()}`);
      return adjustedDate;
    };

    const calculateDueDate = async (turnaroundType, isBwFilm = false) => {
      const now = new Date();
      const nzTime = new Date(now.toLocaleString("en-US", {timeZone: "Pacific/Auckland"}));
      const currentHour = nzTime.getHours();
      const currentDay = nzTime.getDay();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      
      addDebug(`\n=== DUE DATE CALCULATION ===`);
      addDebug(`Current NZ time: ${nzTime.toString()}`);
      addDebug(`Current day: ${dayNames[currentDay]} (${nzTime.toDateString()})`);
      addDebug(`Current hour: ${currentHour}`);
      addDebug(`Turnaround type: ${turnaroundType}`);
      addDebug(`Film type: ${isBwFilm ? 'B&W' : 'C41'}`);
      
      let dueDate;
      
      switch (turnaroundType) {
        case 'fast':
          const isWeekend = currentDay === 0 || currentDay === 6;
          const cutoffHour = isWeekend ? 13 : 14;
          
          addDebug(`FAST service - cutoff: ${cutoffHour}:00 (${isWeekend ? 'weekend' : 'weekday'})`);
          addDebug(`Current hour (${currentHour}) < cutoff (${cutoffHour})? ${currentHour < cutoffHour}`);
          
          if (currentHour < cutoffHour) {
            dueDate = new Date(nzTime);
            addDebug(`Before cutoff - due date starts as TODAY: ${dueDate.toDateString()}`);
          } else {
            const tomorrow = new Date(nzTime);
            tomorrow.setDate(tomorrow.getDate() + 1);
            dueDate = tomorrow;
            addDebug(`After cutoff - due date starts as TOMORROW: ${dueDate.toDateString()}`);
          }
          
          return isBwFilm ? await moveToNextBusinessDay(dueDate) : await moveToNextOperatingDay(dueDate);
          
        case '3day':
          if (isBwFilm) {
            addDebug(`3 Day B&W - adding 3 business days`);
            return await addBusinessDays(nzTime, 3);
          } else {
            addDebug(`3 Day C41 - adding 3 calendar days, then adjusting for holidays`);
            const threeDays = new Date(nzTime);
            threeDays.setDate(threeDays.getDate() + 3);
            addDebug(`After +3 days: ${threeDays.toDateString()}`);
            return await moveToNextOperatingDay(threeDays);
          }
          
        case '1week':
          if (isBwFilm) {
            addDebug(`1 Week B&W - adding 7 calendar days, then adjusting for business days`);
            const oneWeek = new Date(nzTime);
            oneWeek.setDate(oneWeek.getDate() + 7);
            addDebug(`After +7 days: ${oneWeek.toDateString()}`);
            const adjusted = await moveToNextBusinessDay(oneWeek);
            addDebug(`Final date after moving to next business day: ${adjusted.toDateString()}`);
            return adjusted;
          } else {
            addDebug(`1 Week C41 - adding 7 calendar days, then adjusting for holidays`);
            const oneWeek = new Date(nzTime);
            oneWeek.setDate(oneWeek.getDate() + 7);
            addDebug(`After +7 days: ${oneWeek.toDateString()}`);
            const adjusted = await moveToNextOperatingDay(oneWeek);
            addDebug(`Final date after moving to next operating day: ${adjusted.toDateString()}`);
            return adjusted;
          }
          
        default:
          const defaultDate = new Date(nzTime);
          defaultDate.setDate(defaultDate.getDate() + 1);
          return isBwFilm ? await moveToNextBusinessDay(defaultDate) : await moveToNextOperatingDay(defaultDate);
      }
    };

    const formatDate = (date) => {
      const year = date.getFullYear();
      const dateObj = new Date(year, date.getMonth(), date.getDate());
      
      return dateObj.toLocaleDateString('en-NZ', { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric'
      });
    };

    const getTurnaroundType = (productId) => {
      if (labServiceProductIds.fast.includes(productId)) return 'fast';
      if (labServiceProductIds['3day'].includes(productId)) return '3day';
      if (labServiceProductIds['1week'].includes(productId)) return '1week';
      return null;
    };

    const isLabService = (productId) => {
      return getTurnaroundType(productId) !== null;
    };

    const isBwFilm = (productId) => {
      return bwFilmProductIds.includes(productId);
    };

    // Main logic
    if (data.event_type === 'sale.line_items.added' && data.line_items) {
      addDebug(`\n=== WEBHOOK TRIGGERED ===`);
      addDebug(`Processing ${data.line_items.length} line item(s)`);
      
      for (const lineItem of data.line_items) {
        const productId = lineItem.product?.id || '';
        addDebug(`\nLine item ID: ${lineItem.id}, Product ID: ${productId}`);
        
        if (isLabService(productId)) {
          addDebug(`✓ This is a lab service`);
          
          const alreadyHasDueDate = lineItem.custom_fields?.some(field => 
            field.name === 'film_due_date' && field.string_value
          );

          if (!alreadyHasDueDate) {
            // Reset holiday tracker for this item
            holidayEncountered = null;
            
            const turnaroundType = getTurnaroundType(productId);
            const isBw = isBwFilm(productId);
            
            const dueDate = await calculateDueDate(turnaroundType, isBw);
            const dueDateFormatted = formatDate(dueDate);
            
            // Add holiday info to the due date display if applicable
            let dueDateDisplay = dueDateFormatted;
            if (holidayEncountered) {
              dueDateDisplay = `${dueDateFormatted} (adjusted due to ${holidayEncountered})`;
            } else {
              dueDateDisplay = dueDateFormatted;
            }
            
            addDebug(`\n✓ FINAL DUE DATE: ${dueDateDisplay}`);
            addDebug(`Holiday encountered: ${holidayEncountered || 'None'}`);
            addDebug(`Debug log:\n${debugLog.join('\n')}`);

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify({
                actions: [
                  {
                    type: 'set_custom_field',
                    entity: 'line_item',
                    entity_id: lineItem.id,
                    custom_field_name: 'film_due_date',
                    custom_field_value: dueDateDisplay
                  }
                ],
                debug: {
                  log: debugLog,
                  finalDueDate: dueDateDisplay,
                  dueDateTime: dueDate.toISOString(),
                  holidayEncountered: holidayEncountered
                }
              })
            };
          } else {
            addDebug(`Already has due date, skipping`);
          }
        } else {
          addDebug(`✗ Not a lab service`);
        }
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ actions: [], debug: { log: debugLog } })
    };

  } catch (error) {
    console.log('ERROR:', error.message);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message, stack: error.stack })
    };
  }
};
