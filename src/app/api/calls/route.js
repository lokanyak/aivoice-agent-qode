import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const agentId = searchParams.get('agent_id');
    const limit = searchParams.get('limit') || '50';
    const offset = searchParams.get('offset') || '0';

    let query = `
      SELECT 
        c.*,
        a.name as agent_name,
        EXTRACT(EPOCH FROM (COALESCE(c.ended_at, NOW()) - c.started_at))::INTEGER as duration_seconds_calculated
      FROM calls c
      LEFT JOIN agents a ON c.agent_id = a.id
    `;
    
    const conditions = [];
    const values = [];

    if (status) {
      conditions.push(`c.status = $${values.length + 1}`);
      values.push(status);
    }
    
    if (agentId) {
      conditions.push(`c.agent_id = $${values.length + 1}`);
      values.push(parseInt(agentId));
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    query += `
      ORDER BY c.started_at DESC
      LIMIT $${values.length + 1} OFFSET $${values.length + 2}
    `;
    
    values.push(parseInt(limit), parseInt(offset));

    const calls = await sql(query, values);

    // Get total count for pagination
    let countQuery = `SELECT COUNT(*) as total FROM calls c`;
    if (conditions.length > 0) {
      countQuery += ` WHERE ${conditions.join(' AND ')}`;
    }
    
    const [{ total }] = await sql(countQuery, values.slice(0, values.length - 2));

    return Response.json({
      calls: calls.map(call => ({
        ...call,
        started_at: new Date(call.started_at).toISOString(),
        ended_at: call.ended_at ? new Date(call.ended_at).toISOString() : null,
        duration_seconds: call.duration_seconds || call.duration_seconds_calculated || 0
      })),
      pagination: {
        total: parseInt(total),
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    });

  } catch (error) {
    console.error('Error fetching calls:', error);
    return Response.json({ error: 'Failed to fetch calls' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      agent_id, 
      caller_number, 
      call_direction = 'inbound',
      call_sid,
      language = 'en-IN',
      status = 'initiated'
    } = body;

    if (!agent_id || !caller_number) {
      return Response.json({ error: 'agent_id and caller_number are required' }, { status: 400 });
    }

    const [call] = await sql`
      INSERT INTO calls (agent_id, caller_number, call_direction, call_sid, language, status)
      VALUES (${agent_id}, ${caller_number}, ${call_direction}, ${call_sid}, ${language}, ${status})
      RETURNING *
    `;

    return Response.json({ 
      call: {
        ...call,
        started_at: new Date(call.started_at).toISOString(),
        ended_at: call.ended_at ? new Date(call.ended_at).toISOString() : null
      }
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating call:', error);
    return Response.json({ error: 'Failed to create call' }, { status: 500 });
  }
}