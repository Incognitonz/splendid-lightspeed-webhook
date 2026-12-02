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
        'c3d46c6b-d9e3-4acb-8f46-400143ee9565',
        '58e57bb4-8340-4be5-a7fc-4d31dafdc4c1',
        'ffeb3bea-fbc8-4572-b2bb-16e8071e2c81',
        '1387761f-7217-48d4-877c-2e80c675a2d8',
        '22f8fdd9-c228-4faa-a04a-298d8981f8c8',
        '4f1bca27-36bc-4606-979c-85b68deb8868',
        '92cf69e3-2e51-428f-ab19-c078e1e78abf',
        'b82671f6-3595-493e-a955-93c62ea77738',
        'f1d35ae7-f19a-4e64-ad8f-4d2db8d40e21',
        '9dff44fa-1331-478e-86f3-8b39620846ba',
        '3f8cade7-043d-4f82-a16d-d10d2eca966d',
        '137fe1e9-12a1-4e12-9224-532b29d357c0',
        'cae6e400-9edf-49f0-9a77-38998471eeff',
        '661a3162-0774-43ec-9bc1-72bcb3b67422',
        '81201f5e-aea3-4c8f-b258-4d8ba231a0dd',
        'c176be6e-b9a1-4d28-b70d-1d48ab24ba3b',
        '7d47dd44-1a3a-40bd-8e16-41ec4863b753',
        '9a0948f3-f02f-4cda-96ea-6304bc42b2d7',
        '4cf05dfd-59f6-4620-87be-26e84a9761a0',
        '8110a841-68ab-472f-abf0-7ae88960b7ab',
        '9a7a8403-0aa8-4b47-941e-788f77f09a3a'
      ],
      '3day': [
        'f7b997e4-3002-4dbd-bc5f-28b3362f1a48',
        '1589f465-084d-48d9-bed9-d3e9a3a9b6f2',
        'fa493c6c-278c-494d-94d7-6d0b929bd771',
        'f30e7d72-ad59-46c5-8646-51b848e63d10',
        '6b77cf7e-9195-46b7-9d78-031df3571c5a',
        '41904964-541d-4a15-9de5-7cfb12738ba5',
        '53daa8e5-5251-42ce-b545-121436883a84',
        '00e5ad83-f4e7-4059-a7ac-699782c70be3',
        'f56d34a9-41b7-408f-9772-52e20cc73fdd',
        'b10b67f2-76f9-4d1e-9f96-bef3d2ddfbbc',
        '64039ff8-8b7a-4a37-96c0-46881c7653fc',
        '5b248713-9b74-4630-b745-e22cf2c3ce20',
        'ded83018-8f2d-4ff4-b34c-bad213e5f2f6',
        '171731e2-4bf2-4595-aa8a-36eb18145bce',
        'ad11b064-6976-4084-b492-d0824bcce9f6',
        '1af328d1-2744-4f91-aea1-8460bbf4a56d',
        '901e2dc0-0d5f-4860-b17e-b2c27cc289b3',
        'da13928d-0d62-40c0-821c-00bbbd188f9b',
        'd8b5c7be-ee17-4f17-a899-125972fdd3ee',
        '1d6f080a-0f15-4bc1-9988-ed460cea466a',
        '035166a2-a586-4185-8889-df8912431bdd',
        '9bb2f5a0-e9df-4841-bb9a-047cbe77ff3f',
        '163278a8-030d-413b-bec3-c9cb2f2376d6',
        '0e9845f8-55de-4b1e-8e9f-4d8703bdc6b8',
        'c0777a83-de80-44fb-9467-50e8cc69fdf4',
        'b227aa0c-fe03-44b1-9ca5-fcf7a6a24568',
        'a6026032-d793-425c-9588-99b815f6eef3',
        'cc63f052-c67b-4820-bd37-6007303ee709',
        '22104144-106f-4f2c-b05c-e5508a5f0caa',
        '51181931-20c7-4f39-af22-c1ef62599504',
        'e0bd36de-e68a-4450-877c-357ada241218',
        '7e31a18a-85ea-43e4-bfbe-f2350f2496c5',
        '74778ddb-7711-4a81-85cb-3d79756a4e8f',
        '20b2de7e-15ff-4cfc-bc26-97fd307220d8',
        'af7f3c7b-3d38-46fc-ab3d-bc284d98907c',
        '53529d99-12b4-4b18-bdad-562e6f78112b',
        '1001e4ee-9421-426b-957a-ea3edaac1c5d',
        '5db6a2de-f624-42ff-ba41-32bc977ffd8b',
        'c98e528c-d27a-4941-a921-1a95a1b63dd8',
        '00734dcf-7f95-4f35-9950-b59460abf7d5',
        '643007bf-98d8-4464-942c-a2ac05a7aca9',
        '83bc9d55-2d6a-4bbb-ab57-2785e4bab18e',
        'da0176e9-dbf2-4a4d-9833-db7762a88e41',
        'bd1f7b0f-3a1f-460a-8c47-fc27dd944512',
        '9ba99fcf-7db9-4faf-b788-b84774d391e4',
        '59d727b4-eaaa-4c9e-bc54-09391edc2b63',
        '36d95e4c-82c7-49e4-a250-9588ed6ec1b7',
        '6589972c-8ab6-46e1-8c4e-dd72b2b0c9bd',
        'da0d9b76-b144-41be-8e90-1e074e39cf4d',
        '43405c0b-bd9e-4089-abdb-a05bc5e7bc42',
        'efa2f6a6-384a-447b-800d-8e389ccb00ae',
        'c342ce14-2b81-4f19-9c5d-0fbd9a9586fc',
        '2122f68a-c1f9-4699-b43a-acc9c924cdf1',
        '992ee5ca-51f2-44e8-9e3c-f5559ece8ce4',
        '918798ba-22d2-4556-a5b1-bef296a23fbe',
        '4d339326-1975-42fe-a16f-e50637dac592',
        'ff53b87d-a056-49b9-9edb-2f63ae3d43d8',
        'f34f4b8a-ae1c-4549-95af-ee727f6b4480',
        '7d170b05-2e7c-4610-bc11-c4b60b28bd0e',
        '0307bdbb-2947-45f2-9494-dbe429855043',
        '52b1d3b2-67a2-4d65-9ad2-4205552582c7',
        'e2a725e2-2c27-4526-a2fa-e8781e9a7e97',
        'd150f905-5f37-4ea8-9fcd-2335b40e4796',
        'cf4f34f0-30ab-490a-bf70-d232ba3cdcc7'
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
        'd3816d93-d922-4e67-8dbc-5a97579e3291',
        '162cf9d6-2f6a-4438-b040-9f2714e5ca01',
        '6e3ec0f3-bd2e-4f8f-9d90-9b620a5c401d',
        'ec007898-a4dd-40a1-b3e1-28b113764969',
        '1e229d3a-38b2-4f45-b59c-c3fd2d5e04da',
        '60046651-41ce-4dfc-9f48-82529afb9483',
        '393f772c-e164-4aa7-9e1f-2e117f5b58cc',
        'f46867e7-2cd0-4559-acd7-68763bb8aca9',
        '068bb473-dde6-4c36-9fb9-7a1f45169bbb',
        '4eaacf17-5535-4596-a486-7a4d0d1fcc0e',
        '0464d756-4b70-4e79-9803-61e11542abe3',
        '7aac5e56-bfcd-4e33-adaf-19e1f80899ca',
        '5f4accc5-df16-4469-847a-e0b17ad84554',
        '14bd72b1-c283-4f03-b11f-5260cc2df192',
        '8c6986ba-930b-4464-ba31-c21e967353a1',
        '9962db67-26d0-4ef8-b41d-cefe65fcf636',
        '624f146d-b1c6-4df2-92ae-72cd8bc8612d',
        '5646dc9f-b16b-46aa-b45c-972472cbd522',
        'ef4b943b-349d-4e61-85b6-49cc09175aba',
        'eeeb3d24-9495-418c-be42-decaa24231b7',
        '05a5dac7-b753-4a8b-bb16-abbe04e02e8d',
        'c3d3e95b-b4d8-4cc2-9da7-0fa0b374ae6d',
        '939e49fe-2ab8-4c6c-a5d5-10d57c6f5cb2',
        'd84bd3a7-35e2-40a0-bc5e-d625c672f12b',
        'a173b4e8-0edc-4e55-802b-3044a435055c',
        '10f50cf0-50bd-40d5-a290-2e360aa7c743',
        '08c38676-fb7b-43bf-be24-59deb6e69591',
        'e1daf2ec-b250-4091-90e7-81a0ff01ecc1',
        'b526f4e6-5933-4d3d-a1c5-df2ecb4379f5',
        'd12af1d5-b4b0-405e-83b8-3c3b7c5f002f',
        '2c04bebe-0948-486e-a968-f0c7dd1e5cb9',
        'febd042e-1a86-40ac-864c-72caedd2aaff',
        '55aff10a-ad14-487b-aab0-ee351504941c',
        '2d27c92f-c36d-49c5-beb3-87709c936339',
        'dc79e412-c31d-4cb9-853a-680535ab7482',
        'c267d3bb-af5d-4604-adba-cd1fd966c48d',
        '1815f41b-6a91-46d3-9bf0-c1ad0b601dd2',
        '28deff38-283d-494d-9a7b-fd04a1413010',
        '5e45887c-18c0-4f66-b821-61a6a0a3995b',
        'e34e0f7d-ab85-4c90-9b7e-d95e717dbdad',
        '3594471e-b00c-4e24-8f8e-37f0db5b2384',
        '3e3cdf8a-94c0-4f44-af58-6fa179969509',
        'e3a4ed9b-a32c-444b-b16a-914213e43ce4',
        'f5bf100d-37cc-4ceb-ba57-51d652683bc1',
        'a279e47a-a7d0-4611-a14a-e9a3d1f7ecc8',
        '41ac1032-b1a2-4d32-9929-1d3d4c99da1b',
        '6b57b42b-001c-4ab8-8ca2-a057cf802834',
        '7a4541ab-c9a0-400e-9820-08cc23fabcd8',
        'c210698e-f674-44b0-a433-acd8b63acc9c',
        '6b3947ac-91cd-4a3a-a8be-baf1fa8071dd',
        '16441f49-b1fe-41b9-b1e2-5b1ccdb128f3',
        '9a26701a-1c02-430a-8702-45bba45e5257',
        '0ff41e98-ffb7-45ea-ac0d-81e8bd03271f',
        '98520c64-0554-46d9-bbec-fa7742b33054',
        'a3e1cff4-1f39-42ec-8702-70f63f982a83'
      ]
    };
    
    const bwFilmProductIds = [
      'be7dbaad-f6e8-402b-87e2-a345b2eeba11',
      'e38c05b8-1bb0-45d4-897a-852074cee917',
      '16f36d27-3c2a-4238-a385-4f7818d0af4e',
      '2685ab32-0f69-4309-bf29-f5b6a2240073',
      '1e678fe7-9deb-48bf-883a-4460fb40f556',
      '2c531572-14ad-4f2b-8a62-5959b3919f2d',
      'f826b602-ac76-4987-816f-a27a1093c998',
      'b604bd72-a01c-4d1b-af89-df2ffed949af',
      'cc63f052-c67b-4820-bd37-6007303ee709',
      '22104144-106f-4f2c-b05c-e5508a5f0caa',
      '51181931-20c7-4f39-af22-c1ef62599504',
      '7e31a18a-85ea-43e4-bfbe-f2350f2496c5',
      'c0777a83-de80-44fb-9467-50e8cc69fdf4',
      'b227aa0c-fe03-44b1-9ca5-fcf7a6a24568',
      'a6026032-d793-425c-9588-99b815f6eef3',
      'e0bd36de-e68a-4450-877c-357ada241218',
      '3594471e-b00c-4e24-8f8e-37f0db5b2384',
      '3e3cdf8a-94c0-4f44-af58-6fa179969509',
      'e3a4ed9b-a32c-444b-b16a-914213e43ce4',
      'ff53b87d-a056-49b9-9edb-2f63ae3d43d8',
      'f34f4b8a-ae1c-4549-95af-ee727f6b4480',
      '7d170b05-2e7c-4610-bc11-c4b60b28bd0e',
      '6b57b42b-001c-4ab8-8ca2-a057cf802834',
      'd150f905-5f37-4ea8-9fcd-2335b40e4796',
      '7aac5e56-bfcd-4e33-adaf-19e1f80899ca',
      '5f4accc5-df16-4469-847a-e0b17ad84554',
      '14bd72b1-c283-4f03-b11f-5260cc2df192',
      'ef4b943b-349d-4e61-85b6-49cc09175aba',
      '068bb473-dde6-4c36-9fb9-7a1f45169bbb',
      '4eaacf17-5535-4596-a486-7a4d0d1fcc0e',
      '0464d756-4b70-4e79-9803-61e11542abe3',
      '5646dc9f-b16b-46aa-b45c-972472cbd522',
      '8c6986ba-930b-4464-ba31-c21e967353a1',
      '9962db67-26d0-4ef8-b41d-cefe65fcf636',
      '624f146d-b1c6-4df2-92ae-72cd8bc8612d',
      'eeeb3d24-9495-418c-be42-decaa24231b7',
      '00734dcf-7f95-4f35-9950-b59460abf7d5',
      '643007bf-98d8-4464-942c-a2ac05a7aca9',
      '83bc9d55-2d6a-4bbb-ab57-2785e4bab18e',
      '36d95e4c-82c7-49e4-a250-9588ed6ec1b7',
      '1001e4ee-9421-426b-957a-ea3edaac1c5d',
      '5db6a2de-f624-42ff-ba41-32bc977ffd8b',
      'c98e528c-d27a-4941-a921-1a95a1b63dd8',
      '59d727b4-eaaa-4c9e-bc54-09391edc2b63',
      'da0176e9-dbf2-4a4d-9833-db7762a88e41',
      'bd1f7b0f-3a1f-460a-8c47-fc27dd944512',
      '9ba99fcf-7db9-4faf-b788-b84774d391e4',
      '6589972c-8ab6-46e1-8c4e-dd72b2b0c9bd',
      'd3816d93-d922-4e67-8dbc-5a97579e3291',
      '162cf9d6-2f6a-4438-b040-9f2714e5ca01',
      '6e3ec0f3-bd2e-4f8f-9d90-9b620a5c401d',
      'ec007898-a4dd-40a1-b3e1-28b113764969',
      '74778ddb-7711-4a81-85cb-3d79756a4e8f',
      '20b2de7e-15ff-4cfc-bc26-97fd307220d8',
      'af7f3c7b-3d38-46fc-ab3d-bc284d98907c',
      '53529d99-12b4-4b18-bdad-562e6f78112b',
      '5e45887c-18c0-4f66-b821-61a6a0a3995b',
      'e34e0f7d-ab85-4c90-9b7e-d95e717dbdad',
      '1815f41b-6a91-46d3-9bf0-c1ad0b601dd2',
      '28deff38-283d-494d-9a7b-fd04a1413010',
      '918798ba-22d2-4556-a5b1-bef296a23fbe',
      '4d339326-1975-42fe-a16f-e50637dac592',
      '2122f68a-c1f9-4699-b43a-acc9c924cdf1',
      '992ee5ca-51f2-44e8-9e3c-f5559ece8ce4',
      '9a26701a-1c02-430a-8702-45bba45e5257',
      '0ff41e98-ffb7-45ea-ac0d-81e8bd03271f',
      '98520c64-0554-46d9-bbec-fa7742b33054',
      'a3e1cff4-1f39-42ec-8702-70f63f982a83'
    ];

    let holidayEncountered = null;

    const fetchPublicHolidays = async (year) => {
      if (publicHolidaysCache) {
        return publicHolidaysCache;
      }

      try {
        const holidays = await loadHolidaysFromGitHub();
        if (!holidays || holidays.length === 0) {
          return [];
        }
        publicHolidaysCache = holidays;
        return holidays;
      } catch (error) {
        console.error('Error fetching holidays:', error.message);
        return [];
      }
    };

    const isPublicHoliday = async (date) => {
      const year = date.getFullYear();
      const holidays = await fetchPublicHolidays(year);
      const dateString = date.toISOString().split('T')[0];
      
      const isHoliday = holidays.some(holiday => {
        const [day, month, yr] = holiday.ActualDate.split('/');
        const holidayIsoDate = `${yr}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        const match = holidayIsoDate === dateString;
        if (match) {
          holidayEncountered = holiday.HolidayName;
        }
        return match;
      });
      
      return isHoliday;
    };

    const isBusinessDay = async (timestamp) => {
      const date = new Date(timestamp);
      const dayOfWeek = date.getDay();
      
      if (dayOfWeek === 0 || dayOfWeek === 6) {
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
      
      while (addedDays < days) {
        date.setDate(date.getDate() + 1);
        const isBusiness = await isBusinessDay(date.getTime());
        if (isBusiness) {
          addedDays++;
        }
      }
      
      return date;
    };

    const moveToNextOperatingDay = async (date) => {
      let adjustedDate = new Date(date);
      
      let iterations = 0;
      while (!(await isOperatingDay(adjustedDate.getTime()))) {
        adjustedDate.setDate(adjustedDate.getDate() + 1);
        iterations++;
        if (iterations > 100) break;
      }
      
      return adjustedDate;
    };

    const moveToNextBusinessDay = async (date) => {
      let adjustedDate = new Date(date);
      
      let iterations = 0;
      while (!(await isBusinessDay(adjustedDate.getTime()))) {
        adjustedDate.setDate(adjustedDate.getDate() + 1);
        iterations++;
        if (iterations > 100) break;
      }
      
      return adjustedDate;
    };

    const isFastOverrideActive = async () => {
      try {
        const host = event.headers?.host;
        if (!host) return false;
        const protocol = host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https';
        const res = await fetch(`${protocol}://${host}/.netlify/functions/fast-override`);
        if (!res.ok) return false;
        const payload = await res.json();
        const overrides = payload.overrides || {};
        const outletId = String(data.outlet_id || data.sale?.outlet_id || '').trim().toLowerCase();
        const registerId = String(data.register_id || data.sale?.register_id || '').trim().toLowerCase();
        const keysToCheck = [registerId, outletId, 'all'].filter(Boolean);
        return keysToCheck.some(k => overrides[k]?.active === true);
      } catch (err) {
        console.error('Error checking fast override:', err.message);
        return false;
      }
    };

    const calculateDueDate = async (turnaroundType, isBwFilm = false, fastOverrideActive = false) => {
      const now = new Date();
      const nzTime = new Date(now.toLocaleString("en-US", {timeZone: "Pacific/Auckland"}));
      const currentHour = nzTime.getHours();
      const currentDay = nzTime.getDay();
      let dueDate;
      
      switch (turnaroundType) {
        case 'fast':
          const isWeekend = currentDay === 0 || currentDay === 6;
          const cutoffHour = isWeekend ? 13 : 14;
          
          if (!fastOverrideActive && currentHour < cutoffHour) {
            dueDate = new Date(nzTime);
          } else {
            const tomorrow = new Date(nzTime);
            tomorrow.setDate(tomorrow.getDate() + 1);
            dueDate = tomorrow;
          }
          
          return isBwFilm ? await moveToNextBusinessDay(dueDate) : await moveToNextOperatingDay(dueDate);
          
        case '3day':
          if (isBwFilm) {
            return await addBusinessDays(nzTime, 3);
          } else {
            const threeDays = new Date(nzTime);
            threeDays.setDate(threeDays.getDate() + 3);
            return await moveToNextOperatingDay(threeDays);
          }
          
        case '1week':
          const oneWeek = new Date(nzTime);
          oneWeek.setDate(oneWeek.getDate() + 7);
          return isBwFilm ? await moveToNextBusinessDay(oneWeek) : await moveToNextOperatingDay(oneWeek);
          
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
      for (const lineItem of data.line_items) {
        const productId = lineItem.product?.id || '';
        
        if (isLabService(productId)) {
          const alreadyHasDueDate = lineItem.custom_fields?.some(field => 
            field.name === 'film_due_date' && field.string_value
          );

          if (!alreadyHasDueDate) {
            holidayEncountered = null;
            
            const turnaroundType = getTurnaroundType(productId);
            const isBw = isBwFilm(productId);
            const fastOverride = turnaroundType === 'fast' ? await isFastOverrideActive() : false;
            
            const dueDate = await calculateDueDate(turnaroundType, isBw, fastOverride);
            const dueDateFormatted = formatDate(dueDate);
            
            let dueDateDisplay = holidayEncountered 
              ? `${dueDateFormatted} (adjusted due to ${holidayEncountered})`
              : dueDateFormatted;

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
                ]
              })
            };
          }
        }
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ actions: [] })
    };

  } catch (error) {
    console.error('ERROR:', error.message);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message })
    };
  }
};
